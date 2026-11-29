import Book from "../models/Book.js";
import Wishlist from "../models/Wishlist.js";
import Alert from "../models/Alert.js";

export const createBook = async (req,res,next) => {
  try {
    const data={...req.body,owner:req.user._id};
    const book=await Book.create(data);
    // Notify wishlist owners when branch, semester and title keyword match.
    const wishes=await Wishlist.find({branch:book.branch,semester:book.semester});
    const matching=wishes.filter(w=>book.title.toLowerCase().includes(w.titleKeyword.toLowerCase()));
    if(matching.length) await Alert.insertMany(matching.filter(w=>String(w.user)!==String(req.user._id)).map(w=>({
      user:w.user,book:book._id,message:`A matching book "${book.title}" is now listed.`
    })));
    res.status(201).json(book);
  }catch(e){next(e);}
};
export const getBooks = async (req,res,next) => {
  try {
    const {search="",branch="",semester="",minPrice="",maxPrice="",page="1",limit="12"}=req.query;
    const filter={status:"available"};
    if(branch) filter.branch=branch;
    if(semester) filter.semester=Number(semester);
    if(minPrice!=="" || maxPrice!=="") filter.price={};
    if(minPrice!=="") filter.price.$gte=Number(minPrice);
    if(maxPrice!=="") filter.price.$lte=Number(maxPrice);
    if(search) filter.$text={$search:search};
    const p=Math.max(1,Number(page)), size=Math.min(50,Math.max(1,Number(limit)));
    const [books,total]=await Promise.all([
      Book.find(filter).populate("owner","name branch semester").sort({createdAt:-1}).skip((p-1)*size).limit(size),
      Book.countDocuments(filter)
    ]);
    res.json({books,total,page:p,pages:Math.ceil(total/size)});
  }catch(e){next(e);}
};
export const getMyBooks = async (req,res,next) => {
  try {res.json(await Book.find({owner:req.user._id}).sort({createdAt:-1}));}catch(e){next(e);}
};
export const getBook = async (req,res,next) => {
  try {const b=await Book.findById(req.params.id).populate("owner","name email branch semester"); if(!b)return res.status(404).json({message:"Book not found"}); res.json(b);}catch(e){next(e);}
};
export const updateBook = async (req,res,next) => {
  try {
    const b=await Book.findById(req.params.id);
    if(!b)return res.status(404).json({message:"Book not found"});
    if(String(b.owner)!==String(req.user._id) && req.user.role!=="admin")return res.status(403).json({message:"Not allowed"});
    Object.assign(b,req.body); await b.save(); res.json(b);
  }catch(e){next(e);}
};
export const deleteBook = async (req,res,next) => {
  try {
    const b=await Book.findById(req.params.id);
    if(!b)return res.status(404).json({message:"Book not found"});
    if(String(b.owner)!==String(req.user._id) && req.user.role!=="admin")return res.status(403).json({message:"Not allowed"});
    await b.deleteOne(); res.json({message:"Book deleted"});
  }catch(e){next(e);}
};
export const semesterBooks = async (req,res,next) => {
  try {
    const books=await Book.find({branch:req.user.branch,semester:req.user.semester,status:"available"}).populate("owner","name").limit(20);
    res.json(books);
  }catch(e){next(e);}
};
export const bookStats = async (req,res,next) => {
  try {
    const stats=await Book.aggregate([
      {$match:{status:{$in:["available","reserved","sold"]}}},
      {$group:{_id:"$branch",totalBooks:{$sum:1},averagePrice:{$avg:"$price"},soldBooks:{$sum:{$cond:[{$eq:["$status","sold"]},1,0]}}}},
      {$sort:{totalBooks:-1}}
    ]);
    res.json(stats);
  }catch(e){next(e);}
};
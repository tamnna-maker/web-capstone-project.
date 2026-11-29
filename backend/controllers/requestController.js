import Book from "../models/Book.js";
import BookRequest from "../models/BookRequest.js";
export const createRequest=async(req,res,next)=>{
  try{
    const book=await Book.findById(req.params.bookId);
    if(!book)return res.status(404).json({message:"Book not found"});
    if(String(book.owner)===String(req.user._id))return res.status(400).json({message:"You cannot request your own book"});
    if(book.status!=="available")return res.status(400).json({message:"Book is not available"});
    const request=await BookRequest.create({book:book._id,requester:req.user._id,owner:book.owner,message:req.body.message||""});
    res.status(201).json(request);
  }catch(e){if(e.code===11000)return res.status(409).json({message:"You already requested this book"});next(e);}
};
export const myRequests=async(req,res,next)=>{
  try{
    const [sent,received]=await Promise.all([
      BookRequest.find({requester:req.user._id}).populate("book").populate("owner","name"),
      BookRequest.find({owner:req.user._id}).populate("book").populate("requester","name email")
    ]);
    res.json({sent,received});
  }catch(e){next(e);}
};
export const updateRequest=async(req,res,next)=>{
  try{
    const r=await BookRequest.findById(req.params.id).populate("book");
    if(!r)return res.status(404).json({message:"Request not found"});
    if(String(r.owner)!==String(req.user._id))return res.status(403).json({message:"Only book owner can update request"});
    const {status}=req.body;
    if(!["accepted","rejected","completed"].includes(status))return res.status(400).json({message:"Invalid status"});
    if(status==="accepted"){
      if(r.book.status!=="available")return res.status(400).json({message:"Book is no longer available"});
      r.book.status="reserved"; await r.book.save();
    }
    if(status==="completed"){
      r.book.status="sold"; await r.book.save();
    }
    r.status=status; await r.save(); res.json(r);
  }catch(e){next(e);}
};
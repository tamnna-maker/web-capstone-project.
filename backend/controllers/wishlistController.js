import Wishlist from "../models/Wishlist.js";
import Alert from "../models/Alert.js";
export const addWish=async(req,res,next)=>{
  try{const w=await Wishlist.create({user:req.user._id,...req.body});res.status(201).json(w);}
  catch(e){if(e.code===11000)return res.status(409).json({message:"This wishlist item already exists"});next(e);}
};
export const getWishes=async(req,res,next)=>{
  try{const [items,alerts]=await Promise.all([Wishlist.find({user:req.user._id}),Alert.find({user:req.user._id}).populate("book").sort({createdAt:-1})]);res.json({items,alerts});}
  catch(e){next(e);}
};
export const deleteWish=async(req,res,next)=>{
  try{const w=await Wishlist.findOneAndDelete({_id:req.params.id,user:req.user._id});if(!w)return res.status(404).json({message:"Wishlist item not found"});res.json({message:"Removed"});}
  catch(e){next(e);}
};
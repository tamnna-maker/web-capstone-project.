import mongoose from "mongoose";
const schema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
  branch:{type:String,required:true},
  semester:{type:Number,required:true,min:1,max:8},
  titleKeyword:{type:String,required:true,trim:true}
},{timestamps:true});
schema.index({user:1,branch:1,semester:1,titleKeyword:1},{unique:true});
export default mongoose.model("Wishlist",schema);
import mongoose from "mongoose";
const schema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
  book:{type:mongoose.Schema.Types.ObjectId,ref:"Book",required:true},
  message:{type:String,required:true},
  isRead:{type:Boolean,default:false}
},{timestamps:true});
export default mongoose.model("Alert",schema);
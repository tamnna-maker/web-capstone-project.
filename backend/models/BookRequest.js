import mongoose from "mongoose";
const requestSchema = new mongoose.Schema({
  book: { type:mongoose.Schema.Types.ObjectId, ref:"Book", required:true, index:true },
  requester: { type:mongoose.Schema.Types.ObjectId, ref:"User", required:true },
  owner: { type:mongoose.Schema.Types.ObjectId, ref:"User", required:true },
  message: { type:String, maxlength:500, default:"" },
  status: { type:String, enum:["pending","accepted","rejected","completed"], default:"pending" }
}, { timestamps:true });
requestSchema.index({ book:1, requester:1 }, { unique:true });
export default mongoose.model("BookRequest", requestSchema);
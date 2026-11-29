import mongoose from "mongoose";
const bookSchema = new mongoose.Schema({
  owner: { type:mongoose.Schema.Types.ObjectId, ref:"User", required:true, index:true },
  title: { type:String, required:true, trim:true },
  author: { type:String, required:true, trim:true },
  branch: { type:String, required:true, index:true },
  semester: { type:Number, required:true, min:1, max:8, index:true },
  condition: { type:String, enum:["Like New","Good","Fair"], required:true },
  listingType: { type:String, enum:["Sale","Exchange"], required:true },
  price: { type:Number, min:0, default:0 },
  description: { type:String, maxlength:1000, default:"" },
  imageUrl: { type:String, default:"" },
  status: { type:String, enum:["available","reserved","sold"], default:"available", index:true }
}, { timestamps:true });
bookSchema.index({ title:"text", author:"text", description:"text" });
bookSchema.index({ branch:1, semester:1, price:1, status:1 });
export default mongoose.model("Book", bookSchema);
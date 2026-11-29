import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: { type:String, required:true, trim:true },
  email: { type:String, required:true, unique:true, lowercase:true, trim:true, index:true },
  password: { type:String, required:true, minlength:6 },
  branch: { type:String, required:true, trim:true },
  semester: { type:Number, required:true, min:1, max:8 },
  role: { type:String, enum:["student","admin"], default:"student" },
  refreshToken: { type:String, default:null }
}, { timestamps:true });
export default mongoose.model("User", userSchema);
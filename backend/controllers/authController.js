import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const makeAccess = id => jwt.sign({id},process.env.JWT_ACCESS_SECRET,{expiresIn:"15m"});
const makeRefresh = id => jwt.sign({id},process.env.JWT_REFRESH_SECRET,{expiresIn:"7d"});
const safeUser = u => ({id:u._id,name:u.name,email:u.email,branch:u.branch,semester:u.semester,role:u.role});

export const register = async (req,res,next) => {
  try {
    const {name,email,password,branch,semester} = req.body;
    if (!name || !email || !password || !branch || !semester) return res.status(400).json({message:"All fields are required"});
    if (await User.findOne({email})) return res.status(409).json({message:"Email already registered"});
    const hash = await bcrypt.hash(password,12);
    const user = await User.create({name,email,password:hash,branch,semester});
    const refreshToken = makeRefresh(user._id);
    user.refreshToken = refreshToken; await user.save();
    res.cookie("refreshToken",refreshToken,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",maxAge:7*24*60*60*1000});
    res.status(201).json({user:safeUser(user),accessToken:makeAccess(user._id)});
  } catch(e){next(e);}
};
export const login = async (req,res,next) => {
  try {
    const {email,password}=req.body;
    const user=await User.findOne({email});
    if(!user || !(await bcrypt.compare(password,user.password))) return res.status(401).json({message:"Invalid email or password"});
    const refreshToken=makeRefresh(user._id); user.refreshToken=refreshToken; await user.save();
    res.cookie("refreshToken",refreshToken,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",maxAge:7*24*60*60*1000});
    res.json({user:safeUser(user),accessToken:makeAccess(user._id)});
  }catch(e){next(e);}
};
export const refresh = async (req,res,next) => {
  try {
    const token=req.cookies.refreshToken;
    if(!token) return res.status(401).json({message:"Refresh token missing"});
    const decoded=jwt.verify(token,process.env.JWT_REFRESH_SECRET);
    const user=await User.findById(decoded.id);
    if(!user || user.refreshToken!==token) return res.status(401).json({message:"Invalid refresh token"});
    res.json({accessToken:makeAccess(user._id),user:safeUser(user)});
  }catch(e){res.status(401).json({message:"Refresh token expired or invalid"});}
};
export const logout = async (req,res,next) => {
  try {
    const token=req.cookies.refreshToken;
    if(token){try{const d=jwt.verify(token,process.env.JWT_REFRESH_SECRET); await User.findByIdAndUpdate(d.id,{refreshToken:null});}catch{}}
    res.clearCookie("refreshToken",{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production"});
    res.json({message:"Logged out"});
  }catch(e){next(e);}
};
export const me = (req,res)=>res.json({user:safeUser(req.user)});
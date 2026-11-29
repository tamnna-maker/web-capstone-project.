import {createContext,useContext,useEffect,useState} from "react";
import api from "../api";
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem("user"))}catch{return null}});
 const [loading,setLoading]=useState(true);
 const save=(data)=>{localStorage.setItem("accessToken",data.accessToken);localStorage.setItem("user",JSON.stringify(data.user));setUser(data.user)};
 useEffect(()=>{(async()=>{try{const {data}=await api.post("/auth/refresh");save(data)}catch{localStorage.removeItem("accessToken");localStorage.removeItem("user");setUser(null)}finally{setLoading(false)}})()},[]);
 const login=async form=>{const {data}=await api.post("/auth/login",form);save(data)};
 const register=async form=>{const {data}=await api.post("/auth/register",form);save(data)};
 const logout=async()=>{try{await api.post("/auth/logout")}finally{localStorage.removeItem("accessToken");localStorage.removeItem("user");setUser(null)}};
 return <AuthContext.Provider value={{user,loading,login,register,logout}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
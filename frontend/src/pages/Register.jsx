import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Header from "../components/layout/Header";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const submit=(e)=>{e.preventDefault();login(email);toast.success("Account created");navigate("/");};
  return (
    <>
      <Header/>
      <main className="container-page grid min-h-[72vh] place-items-center py-12">
        <form onSubmit={submit} className="w-full max-w-lg rounded-[32px] border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-200/50 sm:p-10">
          <div className="grid size-12 place-items-center rounded-2xl bg-violet-50 font-black text-violet-600">Z</div>
          <h1 className="mt-6 text-3xl font-black">Create your account</h1><p className="mt-2 text-sm text-slate-500">Join ZenvyMart and make shopping feel effortless.</p>
          <input required value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="mt-8 h-12 w-full rounded-xl border px-4 outline-none focus:border-violet-400"/>
          <input required value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email address" className="mt-3 h-12 w-full rounded-xl border px-4 outline-none focus:border-violet-400"/>
          <input required value={password} onChange={e=>setPassword(e.target.value)} minLength="6" type="password" placeholder="Create password" className="mt-3 h-12 w-full rounded-xl border px-4 outline-none focus:border-violet-400"/>
          <button className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 font-bold text-white">Create account <ArrowRight size={17}/></button>
          <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-bold text-violet-600">Sign in</Link></p>
        </form>
      </main>
    </>
  );
}

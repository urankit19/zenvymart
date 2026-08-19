import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";
import Header from "../components/layout/Header";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const submit = (e) => { e.preventDefault(); if(!email || !password) return toast.error("Enter email and password"); login(email); toast.success("Welcome back"); navigate("/"); };

  return (
    <>
      <Header/>
      <main className="container-page grid min-h-[72vh] place-items-center py-12">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl shadow-slate-200/60 md:grid-cols-2">
          <div className="hidden bg-slate-950 p-10 text-white md:block"><div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 font-black">Z</div><h1 className="mt-20 text-4xl font-black">Welcome back.</h1><p className="mt-4 max-w-sm leading-7 text-slate-400">Sign in to see your orders, saved products and personalized ZenvyMart picks.</p></div>
          <form onSubmit={submit} className="p-7 sm:p-10"><h2 className="text-3xl font-black">Sign in</h2><p className="mt-2 text-sm text-slate-500">Continue your ZenvyMart journey.</p>
            <label className="mt-8 block text-sm font-bold">Email<input value={email} onChange={e=>setEmail(e.target.value)} type="email" required placeholder="you@example.com" className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-violet-400"/></label>
            <label className="mt-5 block text-sm font-bold">Password<input value={password} onChange={e=>setPassword(e.target.value)} type="password" required placeholder="••••••••" className="mt-2 h-12 w-full rounded-xl border px-4 outline-none focus:border-violet-400"/></label>
            <button className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 font-bold text-white hover:bg-violet-700">Sign in <ArrowRight size={17}/></button>
            <p className="mt-6 text-center text-sm text-slate-500">New to ZenvyMart? <Link to="/register" className="font-bold text-violet-600">Create account</Link></p>
          </form>
        </div>
      </main>
    </>
  );
}

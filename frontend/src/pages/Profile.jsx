import { Link, useNavigate } from "react-router-dom";
import { LogOut, Package, Heart, UserRound } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, logout } = useAuth(); const navigate=useNavigate();
  return (
    <>
      <Header/><main className="container-page py-10"><div className="flex items-center gap-4"><div className="grid size-16 place-items-center rounded-3xl bg-violet-100 text-xl font-black text-violet-700">{(user?.name||"U")[0].toUpperCase()}</div><div><h1 className="text-3xl font-black">Hello, {user?.name || "Shopper"}</h1><p className="mt-1 text-sm text-slate-500">{user?.email}</p></div></div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">{[[Package,"Orders","/orders"],[Heart,"Wishlist","/wishlist"],[UserRound,"Account details","#"]].map(([Icon,label,to])=><Link key={label} to={to} className="rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"><Icon className="text-violet-600"/><h2 className="mt-5 font-black">{label}</h2><p className="mt-1 text-sm text-slate-500">Manage your {label.toLowerCase()}</p></Link>)}</div>
      <button onClick={()=>{logout();navigate("/");}} className="mt-8 flex items-center gap-2 rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600"><LogOut size={17}/> Sign out</button>
      </main><Footer/>
    </>
  );
}

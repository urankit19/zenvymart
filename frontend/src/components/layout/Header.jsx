import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Heart, UserRound, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { products } from "../../data/products";

export default function Header() {
  const { items } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState("");
  const suggestions = useMemo(() => query.trim() ? products.filter(p => `${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase())).slice(0,4) : [], [query]);

  const submit = (e) => { e.preventDefault(); navigate(`/shop${query ? `?search=${encodeURIComponent(query)}` : ""}`); setQuery(""); };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="bg-slate-950 text-white"><div className="container-page flex h-9 items-center justify-center text-xs font-medium tracking-wide">Free delivery on orders above ₹999 <span className="mx-2 text-slate-500">•</span> Easy 7-day returns</div></div>
      <div className="container-page flex h-[76px] items-center gap-5">
        <Link to="/" className="flex shrink-0 items-center gap-2.5"><div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-200"><span className="text-xl font-black text-white">Z</span></div><div className="hidden sm:block"><div className="text-xl font-black tracking-tight text-slate-950">Zenvy<span className="text-violet-600">Mart</span></div><div className="text-[10px] font-semibold uppercase tracking-[.22em] text-slate-400">shop smarter</div></div></Link>
        <form onSubmit={submit} className="relative ml-auto hidden max-w-xl flex-1 md:block">
          <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products, brands and more..." className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm outline-none transition focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"/>
          {suggestions.length>0 && <div className="absolute left-0 right-0 top-14 overflow-hidden rounded-2xl border bg-white p-2 shadow-2xl">{suggestions.map(p=><button type="button" key={p.id} onClick={()=>navigate(`/product/${p.id}`)} className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-slate-50"><img src={p.image} className="size-10 rounded-lg object-cover" alt=""/><span><b className="block text-sm">{p.name}</b><small className="text-xs text-slate-400">{p.brand}</small></span></button>)}</div>}
        </form>
        <nav className="hidden items-center gap-1 lg:flex"><Link to="/shop" className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">Shop</Link><Link to="/shop?category=fashion" className="flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">Categories <ChevronDown size={14}/></Link></nav>
        <div className="ml-auto flex items-center gap-1 md:ml-0"><Link to="/wishlist" className="relative hidden rounded-xl p-3 text-slate-700 hover:bg-slate-100 sm:block"><Heart size={21}/></Link><Link to={user?"/profile":"/login"} className="hidden rounded-xl p-3 text-slate-700 hover:bg-slate-100 sm:block"><UserRound size={21}/></Link><Link to="/cart" className="relative rounded-xl p-3 text-slate-700 hover:bg-slate-100"><ShoppingBag size={21}/>{items.length>0&&<span className="absolute right-1 top-1 grid min-w-4.5 place-items-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white">{items.length}</span>}</Link><button onClick={()=>setMobile(!mobile)} className="rounded-xl p-3 hover:bg-slate-100 lg:hidden">{mobile?<X size={21}/>:<Menu size={21}/>}</button></div>
      </div>
      {mobile&&<div className="border-t bg-white p-4 lg:hidden"><form onSubmit={submit} className="relative mb-3"><Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search ZenvyMart" className="h-12 w-full rounded-2xl bg-slate-100 pl-12 pr-4 outline-none"/></form><div className="grid grid-cols-2 gap-2">{[["/shop","Shop"],["/wishlist","Wishlist"],["/orders","Orders"],[user?"/profile":"/login",user?"Profile":"Login"]].map(([to,label])=><Link onClick={()=>setMobile(false)} key={label} to={to} className="rounded-xl bg-slate-100 p-3 text-center text-sm font-semibold">{label}</Link>)}</div></div>}
    </header>
  );
}

import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Users, Tags, BarChart3, Settings, LogOut, ExternalLink, Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  ["/admin", LayoutDashboard, "Overview"],
  ["/admin/products", Package, "Products"],
  ["/admin/orders", ShoppingCart, "Orders"],
  ["/admin/users", Users, "Customers"],
  ["/admin/coupons", Tags, "Coupons"],
  ["/admin/analytics", BarChart3, "Analytics"],
  ["/admin/settings", Settings, "Settings"],
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 p-5 text-white transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 font-black">Z</div>
            <div><b className="block">ZenvyMart</b><span className="text-[10px] uppercase tracking-[.2em] text-slate-500">Admin</span></div>
          </Link>
          <button onClick={() => setOpen(false)} className="lg:hidden"><X size={20}/></button>
        </div>

        <p className="mb-3 mt-10 px-3 text-[10px] font-black uppercase tracking-[.2em] text-slate-600">Management</p>
        <nav className="grid gap-1">
          {nav.map(([to, Icon, label]) => (
            <NavLink key={to} end={to === "/admin"} onClick={() => setOpen(false)} to={to}
              className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive ? "bg-white text-slate-950" : "text-slate-400 hover:bg-white/5 hover:text-white"}`}>
              <Icon size={18}/>{label}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-5 left-5 right-5 grid gap-2">
          <Link to="/" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-400 hover:bg-white/5 hover:text-white"><ExternalLink size={17}/> View storefront</Link>
          <button onClick={() => navigate("/")} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-300 hover:bg-red-500/10"><LogOut size={17}/> Sign out</button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-white/90 px-5 backdrop-blur-xl lg:px-8">
          <button onClick={() => setOpen(true)} className="rounded-xl p-2 hover:bg-slate-100 lg:hidden"><Menu size={21}/></button>
          <div className="hidden text-sm font-bold text-slate-500 sm:block">Store management</div>
          <div className="ml-auto flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-full bg-violet-100 text-sm font-black text-violet-700">A</div>
            <div className="hidden sm:block"><p className="text-sm font-bold">Admin</p><p className="text-[11px] text-slate-400">Administrator</p></div>
          </div>
        </header>
        <main className="p-5 lg:p-8"><Outlet/></main>
      </div>
    </div>
  );
}

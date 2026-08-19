import { Plus, Search, MoreHorizontal, Edit3, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { products, formatPrice } from "../data/products";

export default function AdminProducts() {
  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">Catalog</p><h1 className="mt-2 text-3xl font-black">Products</h1><p className="mt-1 text-sm text-slate-500">Manage your product catalog and inventory.</p></div>
        <Link to="/admin/products/new" className="flex w-fit items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white"><Plus size={17}/> Add product</Link>
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border bg-white p-4 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17}/><input placeholder="Search products..." className="h-10 w-full rounded-xl bg-slate-50 pl-10 pr-3 text-sm outline-none"/></div><select className="h-10 rounded-xl border bg-white px-3 text-sm font-semibold"><option>All categories</option><option>Fashion</option><option>Electronics</option><option>Home</option></select></div>

      <div className="mt-4 overflow-hidden rounded-2xl border bg-white"><div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm"><thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-400"><tr><th className="px-5 py-3">Product</th><th>Category</th><th>Price</th><th>Rating</th><th>Stock</th><th>Status</th><th/></tr></thead><tbody>{products.map(p=><tr key={p.id} className="border-t border-slate-100"><td className="px-5 py-3"><div className="flex items-center gap-3"><img src={p.image} className="size-12 rounded-xl object-cover" alt=""/><div><b className="block">{p.name}</b><span className="text-xs text-slate-400">{p.brand}</span></div></div></td><td className="capitalize text-slate-500">{p.category}</td><td className="font-bold">{formatPrice(p.price)}</td><td>{p.rating} / 5</td><td><span className={p.stock<20?"font-bold text-red-500":"font-semibold"}>{p.stock}</span></td><td><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">Active</span></td><td><div className="flex gap-1"><button className="rounded-lg p-2 hover:bg-slate-100"><Edit3 size={15}/></button><button className="rounded-lg p-2 text-red-500 hover:bg-red-50"><Trash2 size={15}/></button><MoreHorizontal size={17} className="m-2 text-slate-400"/></div></td></tr>)}</tbody></table></div></div>
    </>
  );
}

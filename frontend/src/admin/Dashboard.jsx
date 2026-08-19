import { ArrowUpRight, DollarSign, Package, ShoppingCart, Users, MoreHorizontal, TrendingUp } from "lucide-react";

const stats = [
  ["Total revenue", "₹8,42,680", "+18.4%", DollarSign],
  ["Orders", "1,284", "+12.8%", ShoppingCart],
  ["Products", "348", "+6.2%", Package],
  ["Customers", "9,642", "+21.3%", Users],
];

const recent = [
  ["#ZV-10482", "Rahul Sharma", "18 Aug 2026", "₹4,398", "Delivered"],
  ["#ZV-10481", "Priya Das", "18 Aug 2026", "₹2,999", "Processing"],
  ["#ZV-10480", "Aman Verma", "17 Aug 2026", "₹1,899", "Shipped"],
  ["#ZV-10479", "Sneha Roy", "17 Aug 2026", "₹6,490", "Delivered"],
];

export default function Dashboard() {
  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">Overview</p><h1 className="mt-2 text-3xl font-black tracking-tight">Good afternoon, Admin</h1><p className="mt-1 text-sm text-slate-500">Here's what's happening with your store today.</p></div>
        <button className="w-fit rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white">Download report</button>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label,value,growth,Icon]) => <div key={label} className="rounded-2xl border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><div className="grid size-10 place-items-center rounded-xl bg-violet-50 text-violet-600"><Icon size={19}/></div><span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700"><TrendingUp size={12}/>{growth}</span></div><p className="mt-5 text-xs font-semibold text-slate-500">{label}</p><h2 className="mt-1 text-2xl font-black">{value}</h2></div>)}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="rounded-2xl border bg-white p-6">
          <div className="flex items-center justify-between"><div><h2 className="font-black">Revenue overview</h2><p className="mt-1 text-xs text-slate-400">Last 12 months</p></div><button className="rounded-lg border px-3 py-2 text-xs font-bold">2026</button></div>
          <div className="mt-7 flex h-64 items-end gap-3 border-b border-l border-slate-100 px-4">
            {[42,58,49,72,61,82,94,76,88,67,91,100].map((h,i)=><div key={i} className="group flex h-full flex-1 flex-col justify-end"><div style={{height:`${h}%`}} className="rounded-t-lg bg-gradient-to-t from-violet-600 to-indigo-400 transition group-hover:from-violet-500"/><span className="mt-2 text-center text-[9px] text-slate-400">{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</span></div>)}
          </div>
        </section>

        <section className="rounded-2xl border bg-white p-6">
          <h2 className="font-black">Top categories</h2><p className="mt-1 text-xs text-slate-400">Sales distribution</p>
          <div className="mt-7 grid gap-5">
            {[["Electronics",38,"bg-violet-600"],["Fashion",27,"bg-indigo-500"],["Home & Living",19,"bg-emerald-500"],["Beauty",16,"bg-amber-500"]].map(([name,pct,color])=><div key={name}><div className="mb-2 flex justify-between text-xs font-bold"><span>{name}</span><span>{pct}%</span></div><div className="h-2 rounded-full bg-slate-100"><div className={`h-2 rounded-full ${color}`} style={{width:`${pct}%`}}/></div></div>)}
          </div>
        </section>
      </div>

      <section className="mt-6 overflow-hidden rounded-2xl border bg-white">
        <div className="flex items-center justify-between border-b p-5"><div><h2 className="font-black">Recent orders</h2><p className="mt-1 text-xs text-slate-400">Latest transactions from your store</p></div><button className="flex items-center gap-1 text-xs font-bold text-violet-600">View all <ArrowUpRight size={14}/></button></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-400"><tr><th className="px-5 py-3">Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th/></tr></thead><tbody>{recent.map(([id,name,date,total,status])=><tr key={id} className="border-t border-slate-100"><td className="px-5 py-4 font-bold">{id}</td><td>{name}</td><td className="text-slate-500">{date}</td><td className="font-bold">{total}</td><td><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${status==="Delivered"?"bg-emerald-50 text-emerald-700":status==="Shipped"?"bg-blue-50 text-blue-700":"bg-amber-50 text-amber-700"}`}>{status}</span></td><td><MoreHorizontal size={17} className="text-slate-400"/></td></tr>)}</tbody></table></div>
      </section>
    </>
  );
}

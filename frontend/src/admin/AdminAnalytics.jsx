import { BarChart3, TrendingUp, Users, ShoppingBag } from "lucide-react";

const months = [
  ["Jan", 54], ["Feb", 63], ["Mar", 48], ["Apr", 71], ["May", 68],
  ["Jun", 84], ["Jul", 76], ["Aug", 93],
];

export default function AdminAnalytics() {
  return (
    <>
      <div>
        <p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">Insights</p>
        <h1 className="mt-2 text-3xl font-black">Analytics</h1>
        <p className="mt-1 text-sm text-slate-500">Understand sales, customers and product performance.</p>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Revenue", "₹8.42L", "+18.4%", TrendingUp],
          ["Conversion", "4.82%", "+0.7%", BarChart3],
          ["Avg. order", "₹2,846", "+8.1%", ShoppingBag],
          ["Returning", "38.6%", "+4.2%", Users],
        ].map(([label, value, change, Icon]) => (
          <div key={label} className="rounded-2xl border bg-white p-5">
            <div className="flex justify-between"><div className="grid size-10 place-items-center rounded-xl bg-violet-50 text-violet-600"><Icon size={18}/></div><span className="text-xs font-bold text-emerald-600">{change}</span></div>
            <p className="mt-5 text-xs font-semibold text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-black">{value}</p>
          </div>
        ))}
      </div>

      <section className="mt-6 rounded-2xl border bg-white p-6">
        <div className="flex items-center justify-between"><div><h2 className="font-black">Revenue trend</h2><p className="mt-1 text-xs text-slate-400">Monthly performance</p></div><select className="rounded-xl border px-3 py-2 text-xs font-bold"><option>2026</option><option>2025</option></select></div>
        <div className="mt-10 flex h-72 items-end gap-3 border-b border-l border-slate-100 px-4">
          {months.map(([month, value]) => (
            <div key={month} className="group flex h-full flex-1 flex-col justify-end">
              <div className="mb-2 text-center text-[10px] font-bold text-slate-400 opacity-0 transition group-hover:opacity-100">₹{value}k</div>
              <div style={{height:`${value}%`}} className="rounded-t-xl bg-gradient-to-t from-violet-600 to-indigo-400 transition duration-500 group-hover:from-violet-500"/>
              <div className="mt-3 text-center text-[10px] text-slate-400">{month}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

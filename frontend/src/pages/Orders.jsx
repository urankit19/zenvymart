import { Link } from "react-router-dom";
import { PackageCheck, ChevronRight } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

export default function Orders() {
  const orders = [{id:"ZV-10482",date:"18 Aug 2026",status:"Delivered",total:"₹4,398",items:2},{id:"ZV-10391",date:"09 Aug 2026",status:"In transit",total:"₹1,899",items:1}];
  return (
    <>
      <Header/><main className="container-page py-10"><h1 className="text-4xl font-black">My orders</h1><p className="mt-2 text-sm text-slate-500">Track your recent ZenvyMart purchases.</p>
      <div className="mt-8 grid gap-4">{orders.map(o=><div key={o.id} className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-4"><div className="grid size-12 place-items-center rounded-2xl bg-violet-50 text-violet-600"><PackageCheck size={22}/></div><div><div className="font-black">{o.id}</div><p className="mt-1 text-xs text-slate-500">{o.date} • {o.items} item{o.items>1?"s":""}</p></div></div><span className={`w-fit rounded-full px-3 py-1 text-xs font-bold ${o.status==="Delivered"?"bg-emerald-50 text-emerald-700":"bg-amber-50 text-amber-700"}`}>{o.status}</span><b>{o.total}</b><button className="flex items-center gap-1 text-sm font-bold text-violet-600">Details <ChevronRight size={16}/></button></div></div>)}</div>
      </main><Footer/>
    </>
  );
}

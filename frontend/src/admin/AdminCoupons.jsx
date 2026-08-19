import { Plus, Tag, MoreHorizontal } from "lucide-react";

const coupons = [
  ["WELCOME10", "10% off", "₹1,000", "1,842", "Active", "31 Aug 2026"],
  ["FESTIVE500", "₹500 off", "₹3,999", "624", "Active", "15 Sep 2026"],
  ["NEWUSER20", "20% off", "₹1,499", "318", "Active", "30 Sep 2026"],
  ["SUMMER24", "15% off", "₹2,499", "1,104", "Expired", "31 Jul 2026"],
];

export default function AdminCoupons() {
  return (
    <>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">Promotions</p>
          <h1 className="mt-2 text-3xl font-black">Coupons</h1>
          <p className="mt-1 text-sm text-slate-500">Create and manage promotional offers.</p>
        </div>
        <button className="flex w-fit items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white">
          <Plus size={17}/> Create coupon
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          ["Active coupons", "3", "Currently running"],
          ["Redemptions", "3,888", "This month"],
          ["Discount given", "₹2.84L", "This month"],
        ].map(([label, value, text]) => (
          <div key={label} className="rounded-2xl border bg-white p-5">
            <p className="text-xs font-semibold text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-black">{value}</p>
            <p className="mt-1 text-xs text-slate-400">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-400">
              <tr><th className="px-5 py-3">Coupon</th><th>Offer</th><th>Min order</th><th>Used</th><th>Status</th><th>Expires</th><th/></tr>
            </thead>
            <tbody>
              {coupons.map(([code, offer, min, used, status, expires]) => (
                <tr key={code} className="border-t border-slate-100">
                  <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="grid size-9 place-items-center rounded-xl bg-violet-50 text-violet-600"><Tag size={16}/></div><b>{code}</b></div></td>
                  <td className="font-semibold">{offer}</td><td className="text-slate-500">{min}</td><td>{used}</td>
                  <td><span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>{status}</span></td>
                  <td className="text-slate-500">{expires}</td><td><MoreHorizontal size={17} className="text-slate-400"/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

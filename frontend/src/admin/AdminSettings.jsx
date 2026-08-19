import { Bell, Globe, Shield, Store } from "lucide-react";

export default function AdminSettings() {
  return (
    <>
      <div>
        <p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">Configuration</p>
        <h1 className="mt-2 text-3xl font-black">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">Configure your ZenvyMart store.</p>
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-[220px_1fr]">
        <div className="grid h-fit gap-1 rounded-2xl border bg-white p-2">
          {["Store profile", "Notifications", "Security", "Regional"].map((x, i) => <button key={x} className={`rounded-xl px-3 py-2.5 text-left text-sm font-bold ${i===0 ? "bg-violet-50 text-violet-700" : "text-slate-500 hover:bg-slate-50"}`}>{x}</button>)}
        </div>
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="font-black">Store profile</h2>
          <p className="mt-1 text-xs text-slate-400">Basic information shown across your storefront.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold">Store name<input value="ZenvyMart" readOnly className="mt-2 h-11 w-full rounded-xl border bg-slate-50 px-3 outline-none"/></label>
            <label className="text-sm font-bold">Support email<input value="support@zenvymart.com" readOnly className="mt-2 h-11 w-full rounded-xl border bg-slate-50 px-3 outline-none"/></label>
            <label className="text-sm font-bold sm:col-span-2">Store description<textarea defaultValue="Shop smarter. Live better." className="mt-2 min-h-28 w-full rounded-xl border px-3 py-3 outline-none focus:border-violet-400"/></label>
          </div>
          <div className="mt-7 flex justify-end"><button className="rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-bold text-white">Save changes</button></div>
        </div>
      </div>
    </>
  );
}

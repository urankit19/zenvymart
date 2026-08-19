import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, CreditCard, MapPin, Truck } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";

export default function Checkout() {
  const { items, subtotal, shipping, discount, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [payment, setPayment] = useState("cod");

  const placeOrder = (e) => {
    e.preventDefault();
    if (!items.length) return toast.error("Your cart is empty");
    clearCart();
    toast.success("Order placed successfully");
    navigate("/orders");
  };

  return (
    <>
      <Header/>
      <main className="container-page py-10">
        <h1 className="text-4xl font-black tracking-tight">Checkout</h1>
        <div className="mt-8 grid gap-7 lg:grid-cols-[1fr_380px]">
          <form onSubmit={placeOrder} className="space-y-5">
            <section className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-lg font-black"><MapPin size={19} className="text-violet-600"/> Delivery address</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <input required placeholder="Full name" className="rounded-xl border px-4 py-3 outline-none focus:border-violet-400"/>
                <input required placeholder="Phone number" className="rounded-xl border px-4 py-3 outline-none focus:border-violet-400"/>
                <input required placeholder="House / flat / street" className="rounded-xl border px-4 py-3 sm:col-span-2 outline-none focus:border-violet-400"/>
                <input required placeholder="City" className="rounded-xl border px-4 py-3 outline-none focus:border-violet-400"/>
                <input required placeholder="PIN code" className="rounded-xl border px-4 py-3 outline-none focus:border-violet-400"/>
              </div>
            </section>
            <section className="rounded-3xl border border-slate-200 bg-white p-6">
              <h2 className="flex items-center gap-2 text-lg font-black"><CreditCard size={19} className="text-violet-600"/> Payment method</h2>
              <div className="mt-5 grid gap-3">
                {[["cod","Cash on Delivery"],["upi","UPI / Online payment"]].map(([id,label]) => <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 ${payment===id ? "border-violet-400 bg-violet-50" : "border-slate-200"}`}><input type="radio" name="payment" checked={payment===id} onChange={() => setPayment(id)} className="accent-violet-600"/><span className="text-sm font-bold">{label}</span></label>)}
              </div>
            </section>
            <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 py-4 font-black text-white hover:bg-slate-800"><Check size={18}/> Place order</button>
          </form>
          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-black">Summary</h2>
            <div className="mt-5 space-y-3 text-sm">{items.map((i) => <div key={i.id} className="flex justify-between gap-4"><span className="truncate text-slate-500">{i.name} × {i.quantity}</span><b>{formatPrice(i.price*i.quantity)}</b></div>)}</div>
            <div className="my-5 h-px bg-slate-200"/>
            <div className="space-y-3 text-sm"><div className="flex justify-between"><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div><div className="flex justify-between"><span>Shipping</span><b>{shipping ? formatPrice(shipping) : "FREE"}</b></div>{discount>0 && <div className="flex justify-between text-emerald-600"><span>Discount</span><b>-{formatPrice(discount)}</b></div>}<div className="flex justify-between pt-2 text-lg"><span className="font-black">Total</span><b>{formatPrice(total)}</b></div></div>
            <div className="mt-6 flex gap-3 rounded-2xl bg-slate-50 p-4 text-xs text-slate-500"><Truck size={18} className="shrink-0 text-violet-600"/> Estimated delivery in 3–5 business days.</div>
          </aside>
        </div>
      </main>
      <Footer/>
    </>
  );
}

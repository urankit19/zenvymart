import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, ShieldCheck } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal, shipping, discount, total } = useCart();

  if (!items.length) return (
    <>
      <Header/><main className="container-page flex min-h-[60vh] items-center justify-center py-16"><div className="text-center"><div className="mx-auto grid size-20 place-items-center rounded-3xl bg-violet-50 text-violet-600"><ShoppingBag size={32}/></div><h1 className="mt-6 text-3xl font-black">Your cart is empty</h1><p className="mt-2 text-slate-500">Looks like you haven't added anything yet.</p><Link to="/shop" className="mt-6 inline-flex rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white">Start shopping</Link></div></main><Footer/>
    </>
  );

  return (
    <>
      <Header/>
      <main className="container-page py-10">
        <h1 className="text-4xl font-black tracking-tight">Your cart</h1>
        <p className="mt-2 text-sm text-slate-500">{items.length} item{items.length > 1 ? "s" : ""}</p>
        <div className="mt-8 grid gap-7 lg:grid-cols-[1fr_360px]">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-6">
            {items.map((item) => <div key={item.id} className="flex gap-4 border-b border-slate-100 py-5 first:pt-0 last:border-0 last:pb-0">
              <img src={item.image} alt={item.name} className="size-24 rounded-2xl object-cover sm:size-28"/>
              <div className="min-w-0 flex-1"><p className="text-xs font-bold uppercase tracking-wider text-slate-400">{item.brand}</p><h3 className="mt-1 truncate font-bold">{item.name}</h3><p className="mt-2 font-black">{formatPrice(item.price)}</p>
                <div className="mt-3 flex items-center justify-between"><div className="flex items-center rounded-xl border"><button onClick={() => updateQuantity(item.id,item.quantity-1)} className="p-2"><Minus size={14}/></button><span className="w-8 text-center text-xs font-bold">{item.quantity}</span><button onClick={() => updateQuantity(item.id,item.quantity+1)} className="p-2"><Plus size={14}/></button></div><button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-400 hover:text-red-500"><Trash2 size={17}/></button></div>
              </div>
            </div>)}
          </div>
          <div className="h-fit rounded-3xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-black">Order summary</h2>
            <div className="mt-6 grid gap-4 text-sm"><div className="flex justify-between"><span className="text-slate-500">Subtotal</span><b>{formatPrice(subtotal)}</b></div><div className="flex justify-between"><span className="text-slate-500">Shipping</span><b>{shipping ? formatPrice(shipping) : "FREE"}</b></div>{discount>0 && <div className="flex justify-between text-emerald-600"><span>Discount</span><b>-{formatPrice(discount)}</b></div>}<div className="my-1 h-px bg-slate-200"/><div className="flex justify-between text-base"><span className="font-bold">Total</span><b className="text-xl">{formatPrice(total)}</b></div></div>
            <Link to="/checkout" className="mt-7 flex items-center justify-center gap-2 rounded-2xl bg-violet-600 py-4 text-sm font-black text-white hover:bg-violet-700">Proceed to checkout <ArrowRight size={17}/></Link>
            <div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={16} className="text-emerald-600"/> Secure checkout protected by encryption</div>
          </div>
        </div>
      </main>
      <Footer/>
    </>
  );
}

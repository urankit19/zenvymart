import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-950 text-slate-300">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 font-black text-white">Z</div>
            <span className="text-xl font-black text-white">ZenvyMart</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">A modern shopping destination for products that fit your life, your style and your everyday needs.</p>
          <div className="mt-6 flex gap-2">
            {[Instagram, Facebook, Twitter].map((Icon, i) => <button key={i} className="grid size-10 place-items-center rounded-xl bg-white/5 hover:bg-white/10"><Icon size={17}/></button>)}
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Shop</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            <Link to="/shop">All Products</Link><Link to="/shop?category=fashion">Fashion</Link><Link to="/shop?category=electronics">Electronics</Link><Link to="/shop?category=home">Home & Living</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Help</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-400">
            <Link to="/orders">Track Order</Link><Link to="/profile">My Account</Link><Link to="/cart">Shipping & Returns</Link><Link to="/login">Sign In</Link>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-white">Stay in the loop</h3>
          <p className="mt-4 text-sm leading-6 text-slate-400">Get new arrivals, offers and shopping inspiration in your inbox.</p>
          <div className="mt-4 flex overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <input placeholder="Your email" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-slate-600"/>
            <button className="px-4 text-violet-300"><ArrowUpRight size={18}/></button>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 ZenvyMart. All rights reserved.</span>
          <span>
          Developer <span className="font-semibold text-slate-300">Ankit Raj</span>
        </span>
        </div>
      </div>
    </footer>
  );
}

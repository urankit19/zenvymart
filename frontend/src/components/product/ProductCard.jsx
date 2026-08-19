import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(false);

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-200/70">
      <div className="relative aspect-[4/4.5] overflow-hidden bg-slate-100">
        <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/></Link>
        {product.badge && <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold text-slate-800 shadow-sm">{product.badge}</span>}
        <button onClick={() => setLiked(!liked)} className={`absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/95 shadow-sm transition ${liked ? "text-violet-600" : "text-slate-600"}`}><Heart size={18} fill={liked ? "currentColor" : "none"}/></button>
        <button onClick={() => addToCart(product)} className="absolute bottom-3 left-3 right-3 flex translate-y-16 items-center justify-center gap-2 rounded-2xl bg-slate-950 py-3 text-sm font-bold text-white opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ShoppingBag size={17}/> Add to cart</button>
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{product.brand}</p>
        <Link to={`/product/${product.id}`}><h3 className="mt-1 line-clamp-1 font-bold text-slate-900 hover:text-violet-600">{product.name}</h3></Link>
        <div className="mt-2 flex items-center gap-1 text-xs"><Star size={14} className="fill-amber-400 text-amber-400"/><b>{product.rating}</b><span className="text-slate-400">({product.reviews.toLocaleString()})</span></div>
        <div className="mt-3 flex items-end gap-2"><span className="text-lg font-black">{formatPrice(product.price)}</span><del className="text-xs text-slate-400">{formatPrice(product.oldPrice)}</del></div>
      </div>
    </article>
  );
}

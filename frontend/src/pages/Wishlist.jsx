import { Heart } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductGrid from "../components/product/ProductGrid";
import { products } from "../data/products";

export default function Wishlist() {
  return (
    <>
      <Header/><main className="container-page py-10"><div className="flex items-end justify-between"><div><p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">Saved for later</p><h1 className="mt-2 text-4xl font-black">Your wishlist</h1></div><Heart className="hidden text-violet-600 sm:block" size={30}/></div><div className="mt-8"><ProductGrid products={products.slice(2,6)}/></div></main><Footer/>
    </>
  );
}

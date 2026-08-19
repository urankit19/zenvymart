import { ArrowRight, Check, ShieldCheck, Truck, RotateCcw, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import SectionHeading from "../components/common/SectionHeading";
import ProductGrid from "../components/product/ProductGrid";
import { categories, products, formatPrice } from "../data/products";

export default function Home() {
  return (
    <>
      <Header/>
      <main>
        <section className="container-page pt-5">
          <div className="relative min-h-[540px] overflow-hidden rounded-[32px] bg-slate-950 px-7 py-14 text-white sm:px-12 lg:px-16">
            <div className="absolute -right-32 -top-40 size-[520px] rounded-full bg-violet-600/25 blur-3xl"/>
            <div className="absolute -bottom-48 left-1/3 size-[500px] rounded-full bg-indigo-500/20 blur-3xl"/>
            <div className="relative z-10 max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold"><Sparkles size={14} className="text-violet-300"/> Curated for modern living</div>
              <h1 className="text-5xl font-black leading-[1.03] tracking-[-.04em] sm:text-6xl lg:text-7xl">Shop better.<br/><span className="bg-gradient-to-r from-violet-300 to-indigo-300 bg-clip-text text-transparent">Feel better.</span></h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">Discover fashion, tech, beauty and everyday essentials — thoughtfully selected and delivered to your door.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/shop" className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3.2 text-sm font-black !text-black hover:bg-slate-100">Explore collection <ArrowRight size={17}/></Link>
                <Link to="/shop?category=fashion" className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold hover:bg-white/10">Trending now</Link>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-xs font-semibold text-slate-300">
                {["Secure checkout", "7-day returns", "Curated products"].map((x) => <span key={x} className="flex items-center gap-2"><Check size={14} className="text-violet-300"/>{x}</span>)}
              </div>
            </div>
            <div className="absolute bottom-0 right-0 hidden h-full w-[43%] lg:block">
              <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85" className="h-full w-full object-cover opacity-80 mix-blend-screen" alt="Shopping collection"/>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/20 to-transparent"/>
            </div>
          </div>
        </section>

        <section className="container-page py-16">
          <SectionHeading eyebrow="Explore" title="Shop by category" text="Find your next favorite thing by browsing our most-loved collections."/>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/shop?category=${cat.id}`} className="group relative aspect-[.95] overflow-hidden rounded-3xl bg-slate-200">
                <img src={cat.image} alt={cat.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent"/>
                <div className="absolute bottom-4 left-4 text-white"><div className="text-xl">{cat.icon}</div><div className="mt-1 text-sm font-bold">{cat.name}</div></div>
              </Link>
            ))}
          </div>
        </section>

        <section className="container-page pb-16">
          <SectionHeading eyebrow="Customer favorites" title="Trending this week" text="Products shoppers are adding to their carts right now." action={<Link to="/shop" className="text-sm font-bold text-violet-600">View all <ArrowRight className="ml-1 inline" size={15}/></Link>}/>
          <ProductGrid products={products.slice(0, 4)}/>
        </section>

        <section className="border-y border-slate-200 bg-white py-12">
          <div className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Truck, "Free delivery", "On orders above ₹999"],
              [ShieldCheck, "Secure payments", "Protected checkout"],
              [RotateCcw, "Easy returns", "7-day return window"],
              [Sparkles, "Curated quality", "Products worth buying"]
            ].map(([Icon, title, text]) => <div key={title} className="flex gap-4"><div className="grid size-11 shrink-0 place-items-center rounded-2xl bg-violet-50 text-violet-600"><Icon size={20}/></div><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-slate-500">{text}</p></div></div>)}
          </div>
        </section>

        <section className="container-page py-16">
          <div className="grid overflow-hidden rounded-[32px] bg-violet-50 lg:grid-cols-2">
            <div className="p-8 sm:p-12">
              <p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">Zenvy edit</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Good design.<br/>Better prices.</h2>
              <p className="mt-4 max-w-md leading-7 text-slate-600">Fresh picks for your wardrobe, desk and home — without the unnecessary markup.</p>
              <Link to="/shop" className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-bold !text-white">Shop the edit <ArrowRight size={16}/></Link>
            </div>
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85" alt="ZenvyMart collection" className="min-h-72 w-full object-cover"/>
          </div>
        </section>
      </main>
      <Footer/>
    </>
  );
}

import { ArrowLeft, ImagePlus } from "lucide-react";
import { Link } from "react-router-dom";

export default function AddProduct() {
  return (
    <>
      <div className="flex items-center gap-3"><Link to="/admin/products" className="rounded-xl border bg-white p-2 hover:bg-slate-50"><ArrowLeft size={18}/></Link><div><p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">Catalog</p><h1 className="mt-1 text-3xl font-black">Add product</h1></div></div>
      <form className="mt-7 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <section className="rounded-2xl border bg-white p-6"><h2 className="font-black">Product information</h2><div className="mt-5 grid gap-4"><label className="text-sm font-bold">Product name<input placeholder="e.g. AirFlex Pro Wireless Headphones" className="mt-2 h-11 w-full rounded-xl border px-3 outline-none focus:border-violet-400"/></label><div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-bold">Brand<input placeholder="Brand name" className="mt-2 h-11 w-full rounded-xl border px-3 outline-none focus:border-violet-400"/></label><label className="text-sm font-bold">Category<select className="mt-2 h-11 w-full rounded-xl border bg-white px-3"><option>Select category</option><option>Fashion</option><option>Electronics</option><option>Beauty</option><option>Home & Living</option><option>Sports</option><option>Accessories</option></select></label></div><label className="text-sm font-bold">Description<textarea placeholder="Describe the product..." className="mt-2 min-h-36 w-full rounded-xl border px-3 py-3 outline-none focus:border-violet-400"/></label></div></section>
          <section className="rounded-2xl border bg-white p-6"><h2 className="font-black">Pricing & inventory</h2><div className="mt-5 grid gap-4 sm:grid-cols-3"><label className="text-sm font-bold">Price<input type="number" placeholder="2999" className="mt-2 h-11 w-full rounded-xl border px-3"/></label><label className="text-sm font-bold">Compare at<input type="number" placeholder="4999" className="mt-2 h-11 w-full rounded-xl border px-3"/></label><label className="text-sm font-bold">Stock<input type="number" placeholder="50" className="mt-2 h-11 w-full rounded-xl border px-3"/></label></div></section>
        </div>
        <aside className="h-fit rounded-2xl border bg-white p-6"><h2 className="font-black">Product image</h2><div className="mt-4 grid aspect-square place-items-center rounded-2xl border-2 border-dashed bg-slate-50 text-center"><div><ImagePlus className="mx-auto text-slate-400" size={30}/><p className="mt-3 text-sm font-bold">Upload image</p><p className="mt-1 text-xs text-slate-400">PNG, JPG up to 5MB</p><button type="button" className="mt-4 rounded-xl border bg-white px-4 py-2 text-xs font-bold">Choose file</button></div></div><button type="submit" className="mt-5 w-full rounded-xl bg-violet-600 py-3 font-bold text-white">Publish product</button></aside>
      </form>
    </>
  );
}

import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
export default function NotFound(){return <><Header/><main className="container-page grid min-h-[65vh] place-items-center text-center"><div><div className="text-8xl font-black text-violet-600">404</div><h1 className="mt-3 text-3xl font-black">Page not found</h1><p className="mt-2 text-slate-500">The page you're looking for doesn't exist.</p><Link to="/" className="mt-6 inline-block rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-bold text-white">Back home</Link></div></main></>}

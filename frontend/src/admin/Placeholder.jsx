export default function Placeholder({ title, eyebrow, description, children }) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">{eyebrow}</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">{title}</h1>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
      {children || (
        <div className="mt-7 grid min-h-80 place-items-center rounded-2xl border border-dashed bg-white">
          <div className="text-center">
            <div className="text-3xl">✨</div>
            <h2 className="mt-3 font-black">Ready for backend integration</h2>
            <p className="mt-1 text-sm text-slate-400">The UI is prepared for the real API.</p>
          </div>
        </div>
      )}
    </div>
  );
}

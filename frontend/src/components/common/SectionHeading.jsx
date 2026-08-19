export default function SectionHeading({ eyebrow, title, text, action }) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="mb-2 text-xs font-black uppercase tracking-[.2em] text-violet-600">{eyebrow}</p>}
        <h2 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
        {text && <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export default function UnderDevelopment({
  title,
  note,
}: {
  title: string;
  note?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-100/60 px-6 py-16 text-center">
      <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono text-[10px] font-semibold tracking-widest text-amber-700">
        UNDER DEVELOPMENT
      </span>
      <h3 className="text-lg font-semibold text-slate-700">{title}</h3>
      {note && (
        <p className="max-w-md text-sm text-slate-500">{note}</p>
      )}
    </div>
  );
}

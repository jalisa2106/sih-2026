function SitePanel({
  label,
  formOffset,
  buttonClass,
  showDiffMarkers,
}: {
  label: string;
  formOffset?: number;
  buttonClass: string;
  showDiffMarkers?: boolean;
}) {
  return (
    <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-teal-300" />
        <span className="ml-2 font-mono text-[11px] text-slate-500">
          {label}
        </span>
      </div>
      <div className="relative h-[220px] bg-slate-50 p-5">
        <div className="mx-auto mb-5 h-6 w-24 rounded bg-slate-200" />
        <div
          className="relative mx-auto h-[130px] w-[80%] rounded-lg border border-slate-200 bg-white p-4"
          style={formOffset ? { marginTop: formOffset } : undefined}
        >
          <div className="h-7 w-full rounded bg-slate-100" />
          <div className="mt-2.5 h-7 w-full rounded bg-slate-100" />
          <div className={`mt-3 h-8 w-full rounded ${buttonClass}`} />
        </div>

        {showDiffMarkers && (
          <>
            <div className="absolute inset-x-5 top-[52px] h-[130px] rounded-md border-2 border-dashed border-rose-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute bottom-2 right-2 h-2 w-2 rounded-full bg-rose-400 opacity-0 ring-4 ring-rose-100 transition-opacity duration-300 group-hover:opacity-100" />
          </>
        )}
      </div>
    </div>
  );
}

export default function SpotTheDifference() {
  return (
    <section id="spot-the-diff" className="mx-auto max-w-5xl px-6 py-16 text-center">
      <div className="mb-3 flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-widest text-violet-600">
        <span className="h-px w-5 bg-violet-500" />
        Human vs Machine Vision
      </div>
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
        Spot The Pixel-Level Differences
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">
        To a human, these look identical. To a perceptual hashing algorithm,
        they are mathematically distinct. Hover the clone panel to reveal the
        injected tracking pixel and altered form padding.
      </p>

      <div className="mt-10 grid gap-6 text-left sm:grid-cols-2">
        <SitePanel label="paynova.co.in (Genuine)" buttonClass="bg-teal-500" />
        <SitePanel
          label="paynova-support.info (Clone)"
          formOffset={12}
          buttonClass="bg-violet-400"
          showDiffMarkers
        />
      </div>
      <div className="mt-5 font-mono text-[11px] tracking-wide text-slate-400">
        HOVER OVER THE CLONE PANEL TO REVEAL DIFFERENCES
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-16 pb-20 sm:pt-24">
      <div className="mb-5 flex items-center gap-2 font-mono text-xs tracking-widest text-slate-500">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-500" />
        </span>
        SIH 2026 · CHARUSAT DEPSTAR · CHA-46
      </div>
      <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
        Layer 1 — the domain hits our net before anyone else even{" "}
        <span className="text-teal-600">knows it exists.</span>
      </h1>
      <p className="mt-5 max-w-xl text-base text-slate-500">
        No blocklists. No community reports. Just the domain&rsquo;s own live
        infrastructure — read and scored in real time.
      </p>
      <div className="mt-10 flex w-fit flex-wrap divide-x divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="min-w-[150px] px-6 py-5">
          <div className="font-mono text-2xl text-rose-500">24&ndash;72h</div>
          <div className="mt-1 text-[11px] text-slate-400">
            phishing site lifespan
          </div>
        </div>
        <div className="min-w-[150px] px-6 py-5">
          <div className="font-mono text-2xl text-slate-900">days&ndash;wks</div>
          <div className="mt-1 text-[11px] text-slate-400">
            blocklist sync delay
          </div>
        </div>
        <div className="min-w-[150px] px-6 py-5">
          <div className="font-mono text-2xl text-teal-600">minutes</div>
          <div className="mt-1 text-[11px] text-slate-400">
            our detection window
          </div>
        </div>
      </div>
    </section>
  );
}

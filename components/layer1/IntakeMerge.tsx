export default function IntakeMerge() {
  return (
    <section id="intake" className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-teal-600">
        <span className="h-px w-5 bg-teal-500" />
        Candidate Intake
      </div>
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
        Two Sources &rarr; One Queue
      </h2>
      <p className="mt-2 max-w-lg text-sm text-slate-500">
        Every candidate, however discovered, enters the identical pipeline
        downstream.
      </p>

      <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-center sm:gap-10">
        <div className="w-full max-w-[230px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="font-mono text-[9.5px] tracking-wide text-slate-400">
            PRIMARY FEED
          </div>
          <h5 className="mt-1.5 text-sm font-medium text-slate-800">
            WHOIS / Newly-Registered-Domains
          </h5>
        </div>

        <div className="flex flex-col items-center gap-2 pt-2 text-slate-300 sm:pt-8">
          <span className="hidden font-mono text-lg sm:block">&rarr;</span>
          <span className="font-mono text-lg sm:hidden">&darr;</span>
        </div>

        <div className="w-full max-w-[230px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="font-mono text-[9.5px] tracking-wide text-slate-400">
            BONUS · REAL-WORLD
          </div>
          <h5 className="mt-1.5 text-sm font-medium text-slate-800">
            Gmail AppScript Intake
          </h5>
        </div>
      </div>

      <div className="mt-6 flex justify-center sm:mt-10">
        <div className="rounded-xl border border-teal-300 bg-teal-50 px-7 py-3.5 text-center">
          <div className="font-mono text-[10px] tracking-widest text-teal-600">
            MERGE POINT
          </div>
          <h5 className="mt-1 font-mono text-sm font-semibold text-slate-900">
            CANDIDATE QUEUE
          </h5>
        </div>
      </div>
    </section>
  );
}

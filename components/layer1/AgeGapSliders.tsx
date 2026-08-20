"use client";

import { useMemo, useState } from "react";

export default function AgeGapSliders() {
  const [domAge, setDomAge] = useState(10);
  const [sslAge, setSslAge] = useState(2);

  const score = useMemo(() => {
    let s = 95;
    s -= (domAge / 365) * 50;
    s -= (sslAge / 90) * 20;
    return Math.max(0, Math.min(100, Math.round(s)));
  }, [domAge, sslAge]);

  const colors =
    score > 75
      ? { ring: "#e11d48", text: "text-rose-600" }
      : score > 30
        ? { ring: "#d97706", text: "text-amber-600" }
        : { ring: "#0d9488", text: "text-teal-600" };

  return (
    <section id="interactive-sliders" className="mx-auto max-w-3xl px-6 py-16 text-center">
      <div className="mb-3 flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-widest text-teal-600">
        <span className="h-px w-5 bg-teal-500" />
        Play With The Weights
      </div>
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
        Age-Gap Heuristics
      </h2>
      <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">
        Adjust the registration and certificate age to see how the Tier 1
        risk score reacts instantly.
      </p>

      <div className="mt-10 grid gap-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:grid-cols-[1fr_auto] sm:items-center sm:text-left">
        <div className="space-y-6">
          <div>
            <label className="flex justify-between font-mono text-[12px] text-slate-500">
              <span>Domain Age (Days)</span>
              <span className="text-slate-900">{domAge}</span>
            </label>
            <input
              type="range"
              min={0}
              max={365}
              value={domAge}
              onChange={(e) => setDomAge(Number(e.target.value))}
              className="mt-2 w-full accent-teal-600"
            />
          </div>
          <div>
            <label className="flex justify-between font-mono text-[12px] text-slate-500">
              <span>SSL Cert Age (Days)</span>
              <span className="text-slate-900">{sslAge}</span>
            </label>
            <input
              type="range"
              min={0}
              max={90}
              value={sslAge}
              onChange={(e) => setSslAge(Number(e.target.value))}
              className="mt-2 w-full accent-teal-600"
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 sm:pl-6">
          <div className="font-mono text-[11px] text-slate-400">
            TIER 1 RISK SCORE
          </div>
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(${colors.ring} ${score * 3.6}deg, #e2e8f0 0deg)`,
              }}
            />
            <div className="absolute inset-[4px] rounded-full bg-white" />
            <span className={`relative font-mono text-base font-semibold ${colors.text}`}>
              {score}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import type { Outcome } from "./Tier1Pipeline";

const pads: {
  key: Outcome;
  tag: string;
  title: string;
  body: string;
  tone: "genuine" | "phishing" | "ambiguous";
}[] = [
  {
    key: "genuine",
    tag: "LOW SCORE",
    title: "Genuine",
    body: "Logged. No further action.",
    tone: "genuine",
  },
  {
    key: "ambiguous",
    tag: "MID SCORE",
    title: "Ambiguous",
    body: "Proceeds through the gate \u2192",
    tone: "ambiguous",
  },
  {
    key: "phishing",
    tag: "HIGH SCORE",
    title: "Phishing",
    body: "Flagged immediately.",
    tone: "phishing",
  },
];

const toneStyles: Record<
  string,
  { tag: string; lit: string }
> = {
  genuine: { tag: "text-teal-600", lit: "border-teal-500 shadow-[0_0_20px_rgba(13,148,136,0.25)]" },
  phishing: { tag: "text-rose-600", lit: "border-rose-500 shadow-[0_0_20px_rgba(225,29,72,0.22)]" },
  ambiguous: { tag: "text-amber-600", lit: "border-amber-500 shadow-[0_0_20px_rgba(217,119,6,0.22)]" },
};

export default function DecisionBranch({
  activeOutcome,
  score,
}: {
  activeOutcome: Outcome | null;
  score: number | null;
}) {
  return (
    <section id="branch" className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-teal-600">
        <span className="h-px w-5 bg-teal-500" />
        Decision
      </div>
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
        One Score, Three Paths
      </h2>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {pads.map((p) => {
          const active = activeOutcome === p.key;
          const style = toneStyles[p.tone];
          return (
            <div
              key={p.key}
              className={`rounded-2xl border bg-white p-6 text-center transition-all ${
                active ? style.lit : "border-slate-200"
              }`}
            >
              <div className={`font-mono text-[10px] tracking-widest ${style.tag}`}>
                {p.tag}
              </div>
              <h5 className="mt-1 text-base font-semibold text-slate-900">
                {p.title}
              </h5>
              <p className="mt-1 text-[12px] text-slate-500">{p.body}</p>
            </div>
          );
        })}
      </div>

      <p className="mt-6 text-center font-mono text-[11.5px] text-slate-400">
        {activeOutcome
          ? `Layer 1 verdict: ${activeOutcome.toUpperCase()} (score ${score})`
          : "Run a scan above to see where the domain lands."}
      </p>
    </section>
  );
}

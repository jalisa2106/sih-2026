"use client";

import { useRef, useState } from "react";

export type Outcome = "genuine" | "ambiguous" | "phishing";

type Scenario = { domain: string; score: number; outcome: Outcome };

const scenarios: Record<Outcome, Scenario> = {
  genuine: { domain: "paynova.co.in", score: 8, outcome: "genuine" },
  ambiguous: {
    domain: "paynova-support.info",
    score: 54,
    outcome: "ambiguous",
  },
  phishing: {
    domain: "paynova-secure-verify.xyz",
    score: 92,
    outcome: "phishing",
  },
};

const nodes = [
  {
    id: "ssl",
    idx: "01",
    icon: "\u25C8",
    title: "SSL + WHOIS Age",
    tip: "Live TLS handshake for cert issue date + RDAP query for true registration date. Instant, no third-party DB.",
  },
  {
    id: "uptime",
    idx: "02",
    icon: "\u25B2",
    title: "Live Uptime",
    tip: "curl / headless request confirms live, measures response time, captures server headers.",
  },
  {
    id: "agegap",
    idx: "03",
    icon: "\u0394",
    title: "Age-Gap Calc",
    tip: "Candidate age vs. the genuine service it claims to be. Established brands = years old. Phishing = brand new.",
  },
  {
    id: "category",
    idx: "04",
    icon: "\u25CE",
    title: "Reg. Transparency",
    tip: "Claimed identity vs. verifiable WHOIS pattern. Supporting signal only \u2014 extension alone (.in etc.) proves nothing.",
  },
  {
    id: "score",
    idx: "05",
    icon: "\u03A3",
    title: "ML Risk Score",
    tip: "XGBoost / Random Forest combines every signal above into one risk score.",
  },
] as const;

function scoreColor(score: number) {
  if (score < 35) return { ring: "#0d9488", text: "text-teal-600" }; // teal-600
  if (score > 75) return { ring: "#e11d48", text: "text-rose-600" }; // rose-600
  return { ring: "#d97706", text: "text-amber-600" }; // amber-600
}

export default function Tier1Pipeline({
  onOutcome,
}: {
  onOutcome: (o: Outcome, score: number, domain: string) => void;
}) {
  const [selected, setSelected] = useState<Outcome>("ambiguous");
  const [nodeStatus, setNodeStatus] = useState<
    Record<string, "idle" | "scanning" | "done">
  >(Object.fromEntries(nodes.map((n) => [n.id, "idle"])) as Record<
    string,
    "idle" | "scanning" | "done"
  >);
  const [gaugeScore, setGaugeScore] = useState(0);
  const [status, setStatus] = useState(
    "Select a candidate domain, then run the scan."
  );
  const [running, setRunning] = useState(false);
  const cancelled = useRef(false);

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  async function runScan() {
    if (running) return;
    setRunning(true);
    cancelled.current = false;
    const s = scenarios[selected];

    setNodeStatus(
      Object.fromEntries(nodes.map((n) => [n.id, "idle"])) as Record<
        string,
        "idle" | "scanning" | "done"
      >
    );
    setGaugeScore(0);
    setStatus(`\u25CF LIVE tracking ${s.domain} \u2014 entering Tier 1\u2026`);
    await sleep(400);

    for (const n of nodes) {
      if (cancelled.current) return;
      setNodeStatus((prev) => ({ ...prev, [n.id]: "scanning" }));
      await sleep(320);
      setNodeStatus((prev) => ({ ...prev, [n.id]: "done" }));
      await sleep(140);
    }

    const step = Math.max(1, Math.ceil(s.score / 20));
    for (let v = 0; v <= s.score; v += step) {
      if (cancelled.current) return;
      setGaugeScore(Math.min(v, s.score));
      await sleep(22);
    }
    setGaugeScore(s.score);

    setStatus(`Risk score ${s.score} \u2014 routing to decision\u2026`);
    await sleep(500);
    onOutcome(s.outcome, s.score, s.domain);
    setStatus(`Layer 1 verdict: ${s.outcome.toUpperCase()} (score ${s.score})`);

    setRunning(false);
  }

  const colors = scoreColor(gaugeScore);
  const deg = gaugeScore * 3.6;

  return (
    <section id="pipeline" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-teal-600">
        <span className="h-px w-5 bg-teal-500" />
        Tier 1
      </div>
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
        Fast Infrastructure &amp; Behavioural Check
      </h2>
      <p className="mt-2 max-w-lg text-sm text-slate-500">
        Every candidate domain passes through this tier first — five live,
        self-verifiable signals.
      </p>

      <div className="mt-12 overflow-x-auto pb-2">
        <div className="grid min-w-[720px] grid-cols-5 gap-3">
          {nodes.map((n) => {
            const st = nodeStatus[n.id];
            return (
              <div key={n.id} className="group relative">
                <div
                  className={`relative rounded-xl border bg-white p-4 text-center shadow-sm transition-all ${
                    st === "scanning"
                      ? "border-teal-400 shadow-[0_0_0_1px_#2dd4bf,0_0_18px_rgba(45,212,191,0.35)]"
                      : st === "done"
                        ? "border-teal-600"
                        : "border-slate-200"
                  }`}
                >
                  <span className="absolute left-2.5 top-2 font-mono text-[9px] text-slate-300">
                    {n.idx}
                  </span>
                  <span
                    className={`absolute right-2.5 top-2.5 h-2 w-2 rounded-full transition-colors ${
                      st === "scanning"
                        ? "bg-teal-500"
                        : st === "done"
                          ? "bg-teal-600"
                          : "bg-slate-200"
                    }`}
                  />
                  <div
                    className={`mt-1 font-mono text-xl ${
                      st === "idle" ? "text-slate-300" : "text-teal-600"
                    }`}
                  >
                    {n.icon}
                  </div>
                  <h5 className="mt-1 text-[12.5px] font-medium leading-snug text-slate-800">
                    {n.title}
                  </h5>
                  {n.id === "score" && (
                    <div className="relative mx-auto mt-3 flex h-12 w-12 items-center justify-center rounded-full">
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: `conic-gradient(${colors.ring} ${deg}deg, #e2e8f0 0deg)`,
                        }}
                      />
                      <div className="absolute inset-[3px] rounded-full bg-white" />
                      <span
                        className={`relative font-mono text-[11px] font-semibold ${colors.text}`}
                      >
                        {gaugeScore}
                      </span>
                    </div>
                  )}
                </div>
                <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-[190px] -translate-x-1/2 translate-y-1 rounded-lg border border-slate-200 bg-white p-3 text-[11px] text-slate-500 opacity-0 shadow-md transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  {n.tip}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <span className="font-mono text-[11px] text-slate-400">
          DEMO DOMAIN:
        </span>
        <div className="flex flex-wrap gap-2">
          {Object.values(scenarios).map((s) => (
            <button
              key={s.outcome}
              onClick={() => setSelected(s.outcome)}
              className={`rounded-md border px-3 py-1.5 font-mono text-[11.5px] transition-colors ${
                selected === s.outcome
                  ? "border-teal-500 bg-teal-50 text-teal-700"
                  : "border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-800"
              }`}
            >
              {s.domain}
            </button>
          ))}
        </div>
        <button
          onClick={runScan}
          disabled={running}
          className="ml-auto rounded-lg bg-teal-600 px-5 py-2.5 font-mono text-[12.5px] font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          &#9654; RUN SCAN
        </button>
      </div>
      <div className="mt-3 min-h-[16px] font-mono text-[11.5px] text-slate-500">
        {status}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import NavBar from "@/components/shared/NavBar";
import Hero from "@/components/layer1/Hero";
import GapSection from "@/components/layer1/GapSection";
import IntakeMerge from "@/components/layer1/IntakeMerge";
import Tier1Pipeline, { type Outcome } from "@/components/layer1/Tier1Pipeline";
import AgeGapSliders from "@/components/layer1/AgeGapSliders";
import DecisionBranch from "@/components/layer1/DecisionBranch";

export default function Layer1Page() {
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [domain, setDomain] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-slate-50">
      <NavBar />
      <Hero />
      <div className="mx-auto max-w-6xl border-t border-slate-200" />
      <GapSection />
      <div className="mx-auto max-w-6xl border-t border-slate-200" />
      <IntakeMerge />
      <div className="mx-auto max-w-6xl border-t border-slate-200" />
      <Tier1Pipeline
        onOutcome={(o, s, d) => {
          setOutcome(o);
          setScore(s);
          setDomain(d);
        }}
      />
      <div className="mx-auto max-w-6xl border-t border-slate-200" />
      <AgeGapSliders />
      <div className="mx-auto max-w-6xl border-t border-slate-200" />
      <DecisionBranch activeOutcome={outcome} score={score} />

      <section className="mx-auto max-w-4xl px-6 pb-24 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="font-mono text-[11px] tracking-widest text-amber-600">
            THE HANDOFF
          </div>
          <h3 className="mt-2 text-lg font-semibold text-slate-900">
            Only Ambiguous Domains Cross
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
            Genuine and phishing verdicts resolve here and get logged. Only
            the ambiguous slice moves on to the slower, deeper Layer 2 check.
          </p>
          {outcome === "ambiguous" ? (
            <Link
              href="/layer2"
              className="mt-5 inline-block rounded-lg bg-teal-600 px-5 py-2.5 font-mono text-[12.5px] font-semibold text-white transition hover:bg-teal-700"
            >
              Proceed to Layer 2 &rarr;
            </Link>
          ) : (
            <p className="mt-5 font-mono text-[11.5px] text-slate-400">
              {domain
                ? `${domain} resolved at Layer 1 — gate stays sealed.`
                : "Run a scan with the ambiguous candidate to open the gate."}
            </p>
          )}
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center font-mono text-[11px] text-slate-400">
        CHA-46 · SIH 2026 · CHARUSAT DEPSTAR — Layer 1 of 2
      </footer>
    </main>
  );
}

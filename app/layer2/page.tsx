import NavBar from "@/components/shared/NavBar";
import ArrivalHero from "@/components/layer2/ArrivalHero";
import SpotTheDifference from "@/components/layer2/SpotTheDifference";
import UnderDevelopment from "@/components/shared/UnderDevelopment";

export default function Layer2Page() {
  return (
    <main className="min-h-screen bg-slate-50">
      <NavBar />
      <ArrivalHero />
      <div className="mx-auto max-w-6xl border-t border-slate-200" />
      <SpotTheDifference />
      <div className="mx-auto max-w-6xl border-t border-slate-200" />

      <section id="pipeline2" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-violet-600">
          <span className="h-px w-5 bg-violet-500" />
          Tier 2
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Visual &amp; Content Similarity Check
        </h2>
        <p className="mt-2 max-w-lg text-sm text-slate-500">
          Screenshot comparison, perceptual hashing, and DOM/content diffing
          for the domains Tier 1 couldn&rsquo;t confidently resolve.
        </p>
        <div className="mt-8">
          <UnderDevelopment
            title="Tier 2 visual similarity pipeline"
            note="Screenshot capture, perceptual hashing, and CLIP/CNN embedding comparison against the reference site set."
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl border-t border-slate-200" />

      <section id="decision2" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-violet-600">
          <span className="h-px w-5 bg-violet-500" />
          AI Fallback
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          YOLO Logo &amp; Visual Identity Detection
        </h2>
        <p className="mt-2 max-w-lg text-sm text-slate-500">
          Triggered only for the last, most ambiguous cases still unresolved
          after Tier 2.
        </p>
        <div className="mt-8">
          <UnderDevelopment
            title="YOLO brand-logo detection fallback"
            note="Runs a fine-tuned object-detection model on the candidate screenshot to catch a known brand logo on an unrelated domain."
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl border-t border-slate-200" />

      <section id="final" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-violet-600">
          <span className="h-px w-5 bg-violet-500" />
          Final Output
        </div>
        <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Combined Probability &amp; Evidence Dashboard
        </h2>
        <p className="mt-2 max-w-lg text-sm text-slate-500">
          Tier 1, Tier 2, and YOLO signals combined into one final score with
          supporting evidence, exportable as CSV/JSON.
        </p>
        <div className="mt-8">
          <UnderDevelopment
            title="Final analysis dashboard"
            note="Combined score, screenshot evidence, age comparison, and detected logos in one exportable view."
          />
        </div>
      </section>

      <footer className="border-t border-slate-200 py-8 text-center font-mono text-[11px] text-slate-400">
        CHA-46 · SIH 2026 · CHARUSAT DEPSTAR — Layer 2 of 2
      </footer>
    </main>
  );
}

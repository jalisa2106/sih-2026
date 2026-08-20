import Link from "next/link";
import NavBar from "@/components/shared/NavBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <NavBar />
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <div className="mb-4 font-mono text-xs tracking-widest text-teal-600">
          SIH 2026 · CHARUSAT DEPSTAR · CHA-46
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Real-Time Phishing Lookalike Domain Detection
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500">
          A two-tier detection pipeline that scores a candidate domain from
          its own live infrastructure — no waiting on WHOIS or VirusTotal
          blocklists to catch up.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link
            href="/layer1"
            className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:border-teal-300 hover:shadow-md"
          >
            <div className="font-mono text-[11px] tracking-widest text-teal-600">
              LAYER 1
            </div>
            <div className="mt-1 text-lg font-semibold text-slate-900">
              Fast Infrastructure Check
            </div>
            <p className="mt-2 text-sm text-slate-500">
              SSL, WHOIS age, uptime, and registration transparency scored in
              real time for every candidate domain.
            </p>
          </Link>
          <Link
            href="/layer2"
            className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:border-teal-300 hover:shadow-md"
          >
            <div className="font-mono text-[11px] tracking-widest text-teal-600">
              LAYER 2
            </div>
            <div className="mt-1 text-lg font-semibold text-slate-900">
              Visual &amp; Content Similarity
            </div>
            <p className="mt-2 text-sm text-slate-500">
              Reserved for the small slice of domains Tier 1 can&rsquo;t
              confidently resolve on its own.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}

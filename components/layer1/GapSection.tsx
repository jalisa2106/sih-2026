const cells = [
  {
    tag: "ENGINE-BASED",
    title: "VirusTotal",
    body: "A brand-new malicious domain reads \u201cclean\u201d or \u201cunrated\u201d until enough AV engines independently crawl it.",
    metric: "hours \u2192 days",
    tone: "hot" as const,
  },
  {
    tag: "REGISTRY-BASED",
    title: "WHOIS Blocklists",
    body: "Records registration accurately \u2014 says nothing about active phishing use. Sync is global and slow.",
    metric: "days \u2192 weeks",
    tone: "hot" as const,
  },
  {
    tag: "THIS SYSTEM",
    title: "Live Infrastructure Read",
    body: "SSL, WHOIS age, uptime, behaviour \u2014 self-verifiable the moment the site is reachable.",
    metric: "minutes",
    tone: "win" as const,
  },
];

export default function GapSection() {
  return (
    <section id="gap" className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-teal-600">
        <span className="h-px w-5 bg-teal-500" />
        The Opening Argument
      </div>
      <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
        Why WHOIS &amp; VirusTotal Aren&rsquo;t Real-Time
      </h2>
      <p className="mt-2 max-w-lg text-sm text-slate-500">
        Both are accurate — and both wait for someone else to report the
        domain first.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {cells.map((c) => (
          <div
            key={c.title}
            className={`rounded-2xl border p-6 ${
              c.tone === "hot"
                ? "border-rose-100 bg-rose-50/50"
                : "border-teal-100 bg-teal-50/50"
            }`}
          >
            <div className="font-mono text-[10px] tracking-widest text-slate-400">
              {c.tag}
            </div>
            <h4 className="mt-2 text-base font-semibold text-slate-900">
              {c.title}
            </h4>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-500">
              {c.body}
            </p>
            <div
              className={`mt-4 font-mono text-lg font-semibold ${
                c.tone === "hot" ? "text-rose-500" : "text-teal-600"
              }`}
            >
              {c.metric}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

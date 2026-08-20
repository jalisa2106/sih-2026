"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Index" },
  { href: "/layer1", label: "Layer 1" },
  { href: "/layer2", label: "Layer 2" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-6">
      <div className="font-mono text-[11px] tracking-wide text-slate-500">
        CHA-46{" "}
        <b className="text-slate-900">// PHISHING LOOKALIKE DETECTION</b>
      </div>
      <nav className="flex gap-1 rounded-full border border-slate-200 p-1">
        {tabs.map((t) => {
          const active = pathname === t.href;
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wide transition-colors sm:px-4 ${
                active
                  ? "bg-teal-600 font-semibold text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

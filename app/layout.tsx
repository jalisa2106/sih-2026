import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHA-46 · Real-Time Phishing Lookalike Detection",
  description:
    "SIH 2026 — CHARUSAT DEPSTAR — Real-Time Phishing Lookalike Domain Detection prototype dashboard.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";

// not-found.tsx is a special file name: Next.js shows it whenever an address
// has no page, instead of its plain grey "404" screen. It still sits inside
// layout.tsx, so the navbar and footer stay in place.

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="band">
      <div className="wrap" style={{ textAlign: "center", maxWidth: 560 }}>
        <div style={{ width: 160, margin: "0 auto 20px" }}>
          <Logo />
        </div>
        <h1 style={{ fontSize: 44, marginBottom: 14 }}>This page slipped behind the door</h1>
        <p className="mut">
          We couldn&apos;t find what you were looking for. It may not be written yet, or the address may have a small typo.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
          <Link className="btn gold" href="/">
            Back to the home page
          </Link>
          <Link className="btn outline" href="/contact">
            Tell us what you were looking for
          </Link>
        </div>
      </div>
    </section>
  );
}

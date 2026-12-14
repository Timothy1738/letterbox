import type { Metadata } from "next";
import Link from "next/link";
import Icon, { type IconName } from "@/components/Icon";
import Logo from "@/components/Logo";
import PageHeader from "@/components/PageHeader";
import Portrait from "@/components/Portrait";
import { SITE } from "@/lib/data";
import styles from "./page.module.css";

// This file lives at app/about/page.tsx, so it is the page at /about.
// The folder name is the address: no routing file to edit anywhere.

// The browser tab shows "About | Letterbox" thanks to the template in layout.tsx
export const metadata: Metadata = {
  title: "About",
  description: "Letterbox is a place of comfort: stories and reflections for anyone who is hurting, healing or looking for hope.",
};

// Data for the three cards, kept next to the page because only this page uses it
const VALUES: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "leaf",
    title: "Stories that tell the truth",
    text: "Fiction about real pain and real hope, written with care and never in a hurry to tidy things up.",
  },
  {
    icon: "cross",
    title: "Scripture to carry",
    text: "Every chapter and reflection ends with a verse and a question to sit with.",
  },
  {
    icon: "heart",
    title: "A gentle place",
    text: "No ads and no noise. Kind comments, carefully looked after. Christians and seekers equally welcome.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="A letter for anyone who is hurting"
        lead="Letterbox is a place of comfort. It exists so that people in the middle of grief, loneliness, worry or doubt can find a story that sits with them, and a God who has not left."
      >
        <Logo />
      </PageHeader>

      <section className="band">
        <div className={`wrap ${styles.author}`}>
          <Portrait />
          <div>
            <h2 style={{ marginBottom: 16 }}>About the author</h2>
            <p>
              {SITE.author} writes stories and reflections for people who are tired of pretending they are fine. Her characters lose people, lose their way and
              sometimes lose their faith for a while, and they find that God was in the mess with them all along.
            </p>
            <p>She writes early in the morning, publishes new chapters every week and reads every message that comes through the letterbox.</p>
            <p className="note">Sample biography. Replace with your sister&apos;s own words and photo.</p>
            <Link className="btn gold" href="/library">
              Read her stories
            </Link>
          </div>
        </div>
      </section>

      <section className="band tone">
        <div className="wrap">
          <h2 style={{ marginBottom: 24 }}>What you&apos;ll find here</h2>
          <div className={styles.values}>
            {VALUES.map((v) => (
              <div key={v.title} className="card">
                <span className={styles.valueIcon}>
                  <Icon name={v.icon} size={28} />
                </span>
                <h3>{v.title}</h3>
                <p className="mut">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

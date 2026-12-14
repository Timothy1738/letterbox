"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { SITE } from "@/lib/data";
import styles from "./FloatingButtons.module.css";

// The two buttons in the bottom-right corner:
// "back to top" (appears after scrolling) and the chat button that opens a small panel.

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // The function returned here runs when the component is removed: it stops listening.
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const s = SITE.socials;

  return (
    <div className={styles.fabs}>
      <button
        className={`${styles.fab} ${styles.up} ${showTop ? "" : styles.hidden}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        <Icon name="up" />
      </button>

      {chatOpen && (
        <div className={styles.panel}>
          <h4>Talk to us</h4>
          <p className="small mut">We usually reply within a day.</p>
          <Link href="/contact" onClick={() => setChatOpen(false)}>
            <Icon name="mail" /> Contact form
          </Link>
          <a href={`https://wa.me/${SITE.whatsapp}`}><Icon name="wa" /> WhatsApp</a>
          <a href={`https://instagram.com/${s.instagram}`}><Icon name="ig" /> Instagram</a>
          <a href={`https://facebook.com/${s.facebook}`}><Icon name="fb" /> Facebook</a>
          <a href={`https://youtube.com/@${s.youtube}`}><Icon name="yt" /> YouTube</a>
          <a href={`https://tiktok.com/@${s.tiktok}`}><Icon name="tt" /> TikTok</a>
          <a className={styles.helpLink} href="https://findahelpline.com">
            <Icon name="heart" /> Need to talk to someone now? Find a helpline
          </a>
        </div>
      )}

      <button className={`${styles.fab} ${styles.chat}`} onClick={() => setChatOpen(!chatOpen)} aria-label="Talk to us" aria-expanded={chatOpen}>
        <Icon name={chatOpen ? "x" : "chat"} size={24} />
      </button>
    </div>
  );
}

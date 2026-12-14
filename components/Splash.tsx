"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { SITE } from "@/lib/data";
import styles from "./Splash.module.css";

// The opening screen: logo, name and tagline for about two seconds, once per visit.
// The script in layout.tsx adds the class "seen" to <html> on later page loads in the
// same visit, and Splash.module.css hides the splash straight away when that class is there.

export default function Splash() {
  const [stage, setStage] = useState<"showing" | "fading" | "gone">("showing");

  useEffect(() => {
    // Already shown this visit: CSS is hiding it, so there is nothing to time.
    if (document.documentElement.classList.contains("seen")) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fadeTimer = setTimeout(() => {
      setStage("fading");
      try {
        sessionStorage.setItem("letterbox-seen", "1");
      } catch {
        /* storage blocked: the splash will simply show again next time */
      }
    }, reducedMotion ? 900 : 2400);
    const removeTimer = setTimeout(() => setStage("gone"), reducedMotion ? 1500 : 3000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (stage === "gone") return null;

  return (
    <div className={`${styles.splash} ${stage === "fading" ? styles.out : ""}`} role="status" aria-label="Loading Letterbox">
      <div>
        <div className={styles.mark}>
          <Logo />
        </div>
        <div className={styles.name}>Letterbox</div>
        <div className={styles.tagline}>{SITE.tagline}</div>
        <div className={styles.rule} />
      </div>
    </div>
  );
}

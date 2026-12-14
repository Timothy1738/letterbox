"use client";

import Icon from "./Icon";
import styles from "./ThemeToggle.module.css";

// The sun/moon button. The current mode lives on <html data-mode="light|dark">,
// and globals.css swaps every colour based on that attribute.
//
// Notice there is no useState here. Both icons are always in the page, and CSS shows
// the right one based on data-mode. That keeps the server's HTML and the browser's
// HTML identical, which React needs, even before we know the visitor's saved choice.

export default function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.mode === "dark" ? "light" : "dark";
    root.dataset.mode = next;
    try {
      localStorage.setItem("letterbox-mode", next); // remember for next visit
    } catch {
      /* private browsing can block storage: the toggle still works for this visit */
    }
  }

  return (
    <button className={className} onClick={toggle} aria-label="Switch between light and dark mode">
      <span className={styles.moon}>
        <Icon name="moon" />
      </span>
      <span className={styles.sun}>
        <Icon name="sun" />
      </span>
    </button>
  );
}

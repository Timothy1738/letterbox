"use client";
// Client Component because it remembers whether the phone menu is open
// and highlights the link for the page you are on.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import styles from "./Navbar.module.css";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/library", label: "Library" },
  { href: "/articles", label: "Articles" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname(); // the address of the current page, e.g. "/about"
  const [open, setOpen] = useState(false);

  return (
    <header className={`${styles.nav} ${open ? styles.open : ""}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Letterbox home" onClick={() => setOpen(false)}>
          <Logo className={styles.mark} />
          <span>Letterbox</span>
        </Link>

        <nav className={styles.links}>
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={pathname === link.href ? styles.current : ""} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.account}>
          <Link className="btn ghost small" href="/login">
            Sign in
          </Link>
          <Link className="btn gold small" href="/register">
            Join
          </Link>
        </div>

        <ThemeToggle className={styles.mode} />

        <button className={styles.burger} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          <Icon name={open ? "x" : "menu"} size={24} />
        </button>
      </div>
    </header>
  );
}

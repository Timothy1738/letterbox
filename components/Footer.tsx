import Link from "next/link";
import Icon from "./Icon";
import Logo from "./Logo";
import { SITE } from "@/lib/data";
import styles from "./Footer.module.css";

// No "use client" here: the footer never changes after the page loads,
// so it is a Server Component. It is turned into HTML on the server
// and sends no JavaScript to the browser at all.

export function SocialLinks() {
  const s = SITE.socials;
  const links = [
    { href: `https://wa.me/${SITE.whatsapp}`, icon: "wa", label: "WhatsApp" },
    { href: `https://instagram.com/${s.instagram}`, icon: "ig", label: "Instagram" },
    { href: `https://facebook.com/${s.facebook}`, icon: "fb", label: "Facebook" },
    { href: `https://youtube.com/@${s.youtube}`, icon: "yt", label: "YouTube" },
    { href: `https://tiktok.com/@${s.tiktok}`, icon: "tt", label: "TikTok" },
  ] as const;
  return (
    <div className={styles.social}>
      {links.map((l) => (
        <a key={l.label} href={l.href} aria-label={l.label} title={l.label}>
          <Icon name={l.icon} size={18} />
        </a>
      ))}
    </div>
  );
}

/** The quiet support line shown on every page */
export function HelpLine() {
  return (
    <div className={styles.help}>
      <Icon name="heart" size={22} />
      <div className={styles.helpText}>
        <b>Carrying something too heavy right now?</b>
        <span className="mut small">
          You don&apos;t have to carry it alone. Talk to someone today. In Uganda, call Mental Health Uganda free on 0800 21 21 21 (weekdays). If you are in danger,
          call your local emergency number.
        </span>
      </div>
      <a className="btn ghost small" href="https://findahelpline.com">
        Find a helpline near you
      </a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <Link href="/" className={styles.brand}>
              <Logo className={styles.mark} />
              <span>Letterbox</span>
            </Link>
            <p className="mut">Stories and reflections for weary hearts. A quiet place to rest, read and find God in the mess.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/library">Library</Link></li>
              <li><Link href="/articles">Articles</Link></li>
              <li><Link href="/about">About the author</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Your account</h4>
            <ul>
              <li><Link href="/login">Sign in</Link></li>
              <li><Link href="/register">Join Letterbox</Link></li>
              <li><Link href="/dashboard">My shelf</Link></li>
              <li><Link href="/settings">Settings</Link></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li>{SITE.email}</li>
              <li>WhatsApp +{SITE.whatsapp}</li>
              <li>Kampala, Uganda</li>
            </ul>
            <SocialLinks />
          </div>
        </div>

        <HelpLine />

        <div className={styles.bottom}>
          <span>
            © {new Date().getFullYear()} Letterbox. Stories © the author. Scripture quotations are from the Good News Translation (GNT), © 1992 American Bible Society.
            Used by permission.
          </span>
          <span>Titles, figures, reviews and contact details are sample content.</span>
        </div>
      </div>
    </footer>
  );
}

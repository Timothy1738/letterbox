import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import HeroScene from "@/components/HeroScene";
import Icon from "@/components/Icon";
import Logo from "@/components/Logo";
import Portrait from "@/components/Portrait";
import { ArticleCard, BookRow, Stars } from "@/components/BookTile";
import { FEELINGS, FEELING_LIST, QUOTES, SITE, countByFeeling, latestArticles, popularStories, verseForToday } from "@/lib/data";
import styles from "./page.module.css";

// The home page. This is a Server Component (no "use client"):
// it runs on the server, reads the data, and sends finished HTML to the browser.

// Build this page again at most once an hour, so the verse of the day changes.
export const revalidate = 3600;

export default function HomePage() {
  const stories = popularStories(8);
  const articles = latestArticles(3);
  const verse = verseForToday();

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className={`band ${styles.hero}`}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <h1>Finding God in the mess.</h1>
            <p className={styles.lead}>
              Stories and reflections for weary hearts, by {SITE.author}. For Christians, and for anyone who is hurting, healing or looking for hope. Come as you are.
            </p>
            <div className={styles.cta}>
              <Link className="btn gold" href={`/books/${articles[0].slug}`}>
                Read today&apos;s reflection
              </Link>
              <Link className="btn outline" href="/library">
                Browse the library
              </Link>
            </div>
            {/* A plain HTML form: submitting goes to /library?q=...&feel=...
                No JavaScript needed. The library page (Stage 3) reads those values. */}
            <form className={styles.search} action="/library" role="search">
              <input name="q" type="search" placeholder="Search a story, feeling or theme" aria-label="Search" />
              <select name="feel" aria-label="What are you going through?" defaultValue="">
                <option value="">Any feeling</option>
                {FEELING_LIST.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
              <button className="btn gold">
                <Icon name="search" size={18} /> Search
              </button>
            </form>
          </div>
          <div className={styles.heroPicture}>
            <HeroScene />
          </div>
        </div>
      </section>

      {/* ---------- Browse by feeling ---------- */}
      <section className="band tone">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>How is your heart today?</h2>
              <p className="mut" style={{ margin: "8px 0 0" }}>
                Choose what you&apos;re carrying. We&apos;ll find stories and reflections for it.
              </p>
            </div>
            <span className="note">Preview: browse by feeling can be switched off later</span>
          </div>
          <div className={styles.feelings}>
            {FEELING_LIST.map((f) => (
              <Link key={f} className={styles.feeling} href={{ pathname: "/library", query: { feel: f } }}>
                <span className={styles.feelingIcon}>
                  <Icon name={FEELINGS[f].icon} size={22} />
                </span>
                <span>
                  <b>{f}</b>
                  <br />
                  <span className="mut small">
                    {FEELINGS[f].line} · {countByFeeling(f)}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Popular stories ---------- */}
      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <h2>Stories readers keep returning to</h2>
            <Link href="/library?sort=popular">View all</Link>
          </div>
          <BookRow books={stories} />
        </div>
      </section>

      {/* ---------- Latest reflections ---------- */}
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>Latest reflections</h2>
            <Link href="/articles">All articles</Link>
          </div>
          <div className={styles.articles}>
            {articles.map((a) => (
              <ArticleCard key={a.slug} book={a} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Verse for today ---------- */}
      <section className="band tone">
        <div className={`wrap ${styles.verse}`}>
          <div className={styles.verseMark}>
            <Logo />
          </div>
          <div>
            <p className="mut small" style={{ marginBottom: 10 }}>
              A verse for today
            </p>
            <blockquote>
              &ldquo;{verse.text}&rdquo;
              <cite>{verse.ref} (GNT)</cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ---------- About (short) ---------- */}
      <section className="band">
        <div className={`wrap ${styles.two}`}>
          <Portrait />
          <div>
            <h2 style={{ marginBottom: 18 }}>A place of comfort, written from the middle of real life</h2>
            <p className={`mut ${styles.lead}`}>
              Letterbox is where {SITE.author} shares stories and short reflections about grief, loneliness, worry, forgiveness and the stubborn hope of God&apos;s love. None
              of them pretend life is tidy. All of them point to the One who meets us in the mess.
            </p>
            <Link className="btn outline" href="/about">
              About the author
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Plan ---------- */}
      <section className="band" style={{ paddingTop: 0 }}>
        <div className={`wrap card ${styles.plan}`}>
          <div>
            <h2 style={{ marginBottom: 14 }}>Read freely, stay for the stories</h2>
            <ul className={styles.ticks}>
              {[
                "Every article and reflection is free to read",
                "The first chapter of every story is free",
                "Subscribe to read every story, with new chapters each week",
                "Pay by card worldwide, or with Mobile Money in Uganda",
              ].map((line) => (
                <li key={line}>
                  <Icon name="check" /> {line}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className={styles.price}>${SITE.priceUsd.toFixed(2)}</div>
            <p className="mut">a month, cancel any time. {SITE.localPrice}.</p>
            <Link className="btn wine" href="/register">
              Join Letterbox
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="band tone">
        <div className="wrap">
          <div className="section-head">
            <h2>Words from readers</h2>
            <span className="note">Sample quotes, replace with real reader words</span>
          </div>
          <div className={styles.quotes}>
            {QUOTES.map((q) => (
              <figure key={q.who} className={`card ${styles.quote}`}>
                <Stars rating={5} />
                <p>&ldquo;{q.text}&rdquo;</p>
                <figcaption className="mut small">{q.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="band">
        <div className={`wrap ${styles.two}`} style={{ alignItems: "start" }}>
          <div>
            <h2 style={{ marginBottom: 14 }}>Write to us</h2>
            <p className="mut">A question, a story that helped, or just to say hello. Every message is read by a real person.</p>
            <div className={styles.info}>
              <div>
                <span className={styles.infoIcon}>
                  <Icon name="mail" />
                </span>
                {SITE.email}
              </div>
              <a href={`https://wa.me/${SITE.whatsapp}`}>
                <span className={styles.infoIcon}>
                  <Icon name="wa" />
                </span>
                WhatsApp +{SITE.whatsapp}
              </a>
              <div>
                <span className={styles.infoIcon}>
                  <Icon name="pin" />
                </span>
                Based in Kampala, Uganda. Readers everywhere.
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}

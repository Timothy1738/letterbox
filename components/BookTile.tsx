import Link from "next/link";
import BookCover from "./BookCover";
import { SITE, type Book } from "@/lib/data";

// Small pieces shown on many pages: star ratings, a book tile, an article card.
// Their styles live in globals.css (.stars, .tile, .art-card) because several pages use them.

export function Stars({ rating }: { rating: number }) {
  // The gold fill width is a CSS variable, so 4.6 stars fills 92% of the five stars.
  const percent = Math.round((rating / 5) * 100);
  return (
    <span className="stars" style={{ "--p": `${percent}%` } as React.CSSProperties} role="img" aria-label={`${rating} out of 5`}>
      ★★★★★
    </span>
  );
}

export function BookTile({ book }: { book: Book }) {
  return (
    <Link className="tile" href={`/books/${book.slug}`}>
      <BookCover book={book} author={SITE.author} />
      <b>{book.title}</b>
      <span className="tile-meta">
        <span>{book.feel}</span>
        <Stars rating={book.rating} />
      </span>
    </Link>
  );
}

/** A horizontal row of tiles that scrolls sideways on small screens. */
export function BookRow({ books }: { books: Book[] }) {
  return (
    <div className="row">
      {books.map((book) => (
        <BookTile key={book.slug} book={book} />
      ))}
    </div>
  );
}

export function ArticleCard({ book }: { book: Book }) {
  const date = new Date(book.added + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  return (
    <Link className="card art-card" href={`/books/${book.slug}`}>
      <span className="pill">{book.feel}</span>
      <h3>{book.title}</h3>
      <p>{book.blurb}</p>
      <span className="art-meta">
        {book.mins} min read · {date} · Free
      </span>
    </Link>
  );
}

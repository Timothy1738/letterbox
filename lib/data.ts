// Sample content for Stage 1.
// In Stage 2 this file is replaced by a real database, but the shapes
// (the "types" below) stay almost the same, so the pages won't need to change much.

// ---------- Types ----------
// A type describes the shape of a piece of data. TypeScript checks every
// use of a Book against this list, so a typo like book.titel is caught as you type.

export type Feeling =
  | "Grief"
  | "Loneliness"
  | "Anxiety"
  | "Hope"
  | "Forgiveness"
  | "Faith and doubt";

export type BookType = "Novel" | "Short stories" | "Article";

/** Cover colour schemes: k = ink, w = oxblood, i = cream, d = honey */
export type Tone = "k" | "w" | "i" | "d";

export type Book = {
  slug: string; // the part of the web address, e.g. /books/the-long-road-home
  title: string;
  type: BookType;
  feel: Feeling;
  rating: number;
  reviews: number;
  reads: number;
  mins: number; // reading time in minutes
  chapters: number;
  tone: Tone;
  added: string; // date published, YYYY-MM-DD
  blurb: string;
};

// ---------- Site settings ----------

export const SITE = {
  name: "Letterbox",
  tagline: "Finding God in the mess",
  author: "Apok Immaculate", // sample name: replace with your sister's
  priceUsd: 3.99,
  localPrice: "UGX 15,000 a month by MTN or Airtel Mobile Money",
  email: "hello@letterboxstories.com",
  whatsapp: "256700000000",
  socials: {
    instagram: "letterbox.stories",
    facebook: "letterboxstories",
    youtube: "letterboxstories",
    tiktok: "letterbox.stories",
  },
};

// ---------- Feelings ----------

export const FEELINGS: Record<Feeling, { line: string; icon: IconName }> = {
  Grief: { line: "When you have lost someone", icon: "drop" },
  Loneliness: { line: "When you feel alone", icon: "candle" },
  Anxiety: { line: "When your mind won’t rest", icon: "wave" },
  Hope: { line: "When you need a reason to keep going", icon: "rise" },
  Forgiveness: { line: "When it’s hard to let go", icon: "leaf" },
  "Faith and doubt": { line: "When God feels far away", icon: "cross" },
};

export const FEELING_LIST = Object.keys(FEELINGS) as Feeling[];

// ---------- Verses (Good News Translation) ----------
// Check each against the printed GNT before launch.

export const VERSES: Record<Feeling, { text: string; ref: string; question: string }> = {
  Grief: {
    text: "He heals the broken-hearted and bandages their wounds.",
    ref: "Psalm 147:3",
    question: "What is one memory you want to hold on to today?",
  },
  Loneliness: {
    text: "And I will be with you always, to the end of the age.",
    ref: "Matthew 28:20",
    question: "Who is one person you could reach out to this week?",
  },
  Anxiety: {
    text: "Come to me, all of you who are tired from carrying heavy loads, and I will give you rest.",
    ref: "Matthew 11:28",
    question: "What is the heaviest thing you are carrying right now? Name it, and hand it over.",
  },
  Hope: {
    text: "The LORD’s unfailing love and mercy still continue, fresh as the morning, as sure as the sunrise.",
    ref: "Lamentations 3:22–23",
    question: "Where have you seen a small mercy this week?",
  },
  Forgiveness: {
    text: "Instead, be kind and tender-hearted to one another, and forgive one another, as God has forgiven you through Christ.",
    ref: "Ephesians 4:32",
    question: "Is there someone, maybe yourself, you are ready to begin forgiving?",
  },
  "Faith and doubt": {
    text: "The LORD is near to those who are discouraged; he saves those who have lost all hope.",
    ref: "Psalm 34:18",
    question: "What would you say to God if you knew he was listening?",
  },
};

/** Picks one verse per day, the same for every visitor that day. */
export function verseForToday(date = new Date()) {
  const dayNumber = date.getFullYear() * 372 + date.getMonth() * 31 + date.getDate();
  const feeling = FEELING_LIST[dayNumber % FEELING_LIST.length];
  return VERSES[feeling];
}

// ---------- Books and articles ----------

export const BOOKS: Book[] = [
  { slug: "the-long-road-home", title: "The Long Road Home", type: "Novel", feel: "Grief", rating: 4.8, reviews: 212, reads: 9840, mins: 310, chapters: 18, tone: "k", added: "2026-06-12", blurb: "After her father’s funeral, Nalule walks from Kampala to the village he left, carrying the last letter he wrote, and finds God waiting in the places she ran from." },
  { slug: "letters-to-nobody", title: "Letters to Nobody", type: "Novel", feel: "Loneliness", rating: 4.7, reviews: 188, reads: 8620, mins: 240, chapters: 16, tone: "w", added: "2026-09-02", blurb: "Esther writes her prayers as letters to an address that no longer exists. One rainy Thursday, someone writes back." },
  { slug: "the-house-on-hill-road", title: "The House on Hill Road", type: "Novel", feel: "Forgiveness", rating: 4.6, reviews: 154, reads: 7310, mins: 280, chapters: 20, tone: "i", added: "2026-04-18", blurb: "Three siblings return to their mother’s house to settle her will, and the old wounds she spent years praying would heal." },
  { slug: "a-lantern-on-the-lake", title: "A Lantern on the Lake", type: "Novel", feel: "Hope", rating: 4.7, reviews: 167, reads: 7740, mins: 330, chapters: 21, tone: "d", added: "2026-11-14", blurb: "A fisherman’s daughter on Lake Victoria learns that the smallest light is enough to find the way home." },
  { slug: "rain-over-entebbe", title: "Rain Over Entebbe", type: "Novel", feel: "Faith and doubt", rating: 4.5, reviews: 131, reads: 6900, mins: 260, chapters: 19, tone: "k", added: "2026-02-10", blurb: "A pastor who has quietly stopped believing shares an umbrella with a stranger who never has." },
  { slug: "what-the-river-kept", title: "What the River Kept", type: "Novel", feel: "Grief", rating: 4.5, reviews: 102, reads: 4820, mins: 250, chapters: 17, tone: "w", added: "2026-05-09", blurb: "When the river runs low, a widower finds his wife’s journal, full of the prayers she prayed for him." },
  { slug: "seven-doors", title: "Seven Doors", type: "Novel", feel: "Anxiety", rating: 4.4, reviews: 84, reads: 3640, mins: 270, chapters: 18, tone: "i", added: "2026-06-30", blurb: "Behind each door of her grandmother’s house waits a fear she must face, and a promise she forgot." },
  { slug: "quiet-hours", title: "Quiet Hours", type: "Short stories", feel: "Anxiety", rating: 4.4, reviews: 96, reads: 4210, mins: 120, chapters: 9, tone: "d", added: "2026-10-21", blurb: "Nine stories for the nights when sleep won’t come, set between midnight and dawn." },
  { slug: "small-mercies", title: "Small Mercies", type: "Short stories", feel: "Hope", rating: 4.3, reviews: 64, reads: 2870, mins: 95, chapters: 7, tone: "w", added: "2026-03-15", blurb: "Seven small kindnesses that quietly change seven ordinary lives." },
  { slug: "honey-and-thorns", title: "Honey and Thorns", type: "Short stories", feel: "Forgiveness", rating: 4.5, reviews: 119, reads: 5310, mins: 140, chapters: 8, tone: "k", added: "2026-10-05", blurb: "Stories of families who chose to forgive before they felt ready." },
  { slug: "the-empty-chair", title: "The Empty Chair", type: "Short stories", feel: "Loneliness", rating: 4.6, reviews: 71, reads: 2950, mins: 110, chapters: 6, tone: "i", added: "2026-11-28", blurb: "Stories for the first Christmas without someone you love." },
  { slug: "when-god-feels-silent", title: "When God Feels Silent", type: "Article", feel: "Faith and doubt", rating: 4.8, reviews: 64, reads: 5120, mins: 8, chapters: 1, tone: "d", added: "2026-11-30", blurb: "What to do in the seasons when your prayers seem to hit the ceiling." },
  { slug: "grief-is-not-a-lack-of-faith", title: "Grief Is Not a Lack of Faith", type: "Article", feel: "Grief", rating: 4.9, reviews: 81, reads: 6230, mins: 7, chapters: 1, tone: "k", added: "2026-11-21", blurb: "Why tears and trust can live in the same heart." },
  { slug: "five-quiet-minutes-for-an-anxious-mind", title: "Five Quiet Minutes for an Anxious Mind", type: "Article", feel: "Anxiety", rating: 4.7, reviews: 52, reads: 4410, mins: 6, chapters: 1, tone: "w", added: "2026-12-04", blurb: "A short guided pause with scripture for when your thoughts are racing." },
  { slug: "learning-to-forgive-yourself", title: "Learning to Forgive Yourself", type: "Article", feel: "Forgiveness", rating: 4.8, reviews: 47, reads: 3380, mins: 9, chapters: 1, tone: "i", added: "2026-10-16", blurb: "Grace is not only for other people." },
  { slug: "you-are-not-alone-in-the-waiting", title: "You Are Not Alone in the Waiting", type: "Article", feel: "Hope", rating: 4.7, reviews: 39, reads: 2960, mins: 7, chapters: 1, tone: "d", added: "2026-09-12", blurb: "For everyone still waiting on an answer." },
];

// ---------- Helpers the pages use ----------

export const isArticle = (b: Book) => b.type === "Article";

/** Stories (not articles), most-read first */
export function popularStories(limit = 8) {
  return BOOKS.filter((b) => !isArticle(b))
    .sort((a, b) => b.reads - a.reads)
    .slice(0, limit);
}

/** Articles, newest first */
export function latestArticles(limit = 3) {
  return BOOKS.filter(isArticle)
    .sort((a, b) => b.added.localeCompare(a.added))
    .slice(0, limit);
}

export function countByFeeling(feel: Feeling) {
  return BOOKS.filter((b) => b.feel === feel).length;
}

export const QUOTES = [
  { text: "I found Letterbox in the hardest month of my life. I read a chapter every night and slowly started praying again.", who: "Sample reader, Kampala" },
  { text: "The articles are short enough for my lunch break, and they stay with me all day.", who: "Sample reader, London" },
  { text: "Gentle, honest stories. No pressure, just hope.", who: "Sample reader, Houston" },
];

// Imported at the bottom to keep the data first; TypeScript doesn't mind the order.
import type { IconName } from "@/components/Icon";

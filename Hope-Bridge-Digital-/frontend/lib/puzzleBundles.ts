// Bundles of the picture puzzle books by Maria Saeed Akif: "Odd One Out!" (six levels) and "Circle It!".
// Covers in /public/shop/<id>/bundle.jpg are made from the real book covers.
// The download ZIPs are uploaded in the admin panel.
import type { Product } from "./products";
import { circleItProducts } from "./circleIt";
import { oddOneOutProducts } from "./oddOneOut";

const ooEbooks = oddOneOutProducts.filter((p) => p.type === "eBook");
const ooPrintables = oddOneOutProducts.filter((p) => p.type === "Printable");
const LEVELS = ["Level 1: Colours (ages 3+)", "Level 2: Shapes and Sizes (3–4)", "Level 3: Groups (4–5)", "Level 4: Clever Clues (5–6)", "Level 5: Count It (5–7)", "Level 6: Think Harder (7+ and adults)"];
const levelWords = ["Colours", "Shapes", "Groups", "Clues", "Counting", "Hidden rules"];
const WHO = ["Children aged 3 and up, one level at a time", "Parents at home and teachers in class", "Speech, language and special education therapists"];
const cover = (id: string) => `/shop/${id}/bundle.jpg`;

export const oddOneOutEbookBundle: Product = {
  id: "odd-one-out-ebooks-complete-set",
  title: "Odd One Out! Complete Set · All 6 E-books",
  blurb: "All six levels of Odd One Out! as interactive e-books: 96 picture puzzles from colours to hidden rules, with read-aloud, stars and certificates.",
  type: "Bundle",
  price: 5,
  emoji: "🔍",
  bg: "#e3f2fd",
  pages: "6 e-books · 96 puzzles",
  format: "ZIP of 6 interactive HTML e-books",
  look: "flat",
  image: cover("odd-one-out-ebooks-complete-set"),
  images: [cover("odd-one-out-ebooks-complete-set"), ...[1, 4, 6].map((n) => `/shop/odd-one-out-level-${n}-ebook/m2.jpg`)],
  words: levelWords,
  facts: [{ v: "6", l: "levels" }, { v: "96", l: "puzzles" }, { v: "6", l: "certificates" }],
  sold: {},
  details: {
    description: "The whole Odd One Out! series as interactive e-books, so a child can move up a level whenever they are ready. Each level has 16 picture puzzles: tap the one that is different, then choose why (from Level 2), hear it read aloud, win stars and print a certificate. The puzzles start with simple colours at age 3 and end with hidden rules that challenge older children and adults.",
    includes: [...LEVELS.map((l) => `E-book ${l}`), "16 puzzles, a learning page and a certificate in every level", "Opens in any browser: computer, tablet or phone"],
    forWho: WHO,
    previews: ["All six e-books", "Level 1: Colours", "Level 4: Clever Clues", "Level 6: Think Harder"],
    faq: [
      { q: "How do I open the e-books?", a: "Unzip the download and open any HTML file in your web browser. They work offline on a computer, tablet or phone." },
      { q: "Which level should we start with?", a: "Start with the level that matches your child's age, or one level lower so the first puzzles feel easy. Move up when they get most answers right." },
    ],
  },
};

export const oddOneOutPrintableBundle: Product = {
  id: "odd-one-out-printables-complete-set",
  title: "Odd One Out! Complete Set · All 6 Printables",
  blurb: "All six levels of Odd One Out! as A4 printables: 96 picture puzzles to circle and explain, with learning pages, certificates and answers.",
  type: "Bundle",
  price: 5,
  emoji: "🔍",
  bg: "#fdeef4",
  pages: "6 PDFs · 66 pages",
  format: "ZIP of 6 printable PDFs · A4",
  look: "flat",
  image: cover("odd-one-out-printables-complete-set"),
  images: [cover("odd-one-out-printables-complete-set"), ...[2, 3, 5].map((n) => `/shop/odd-one-out-level-${n}-printable-a4/m2.jpg`)],
  words: levelWords,
  facts: [{ v: "6", l: "levels" }, { v: "96", l: "puzzles" }, { v: "66", l: "pages" }],
  sold: {},
  details: {
    description: "The whole Odd One Out! series to print on A4 paper. Each level has 16 picture puzzles: circle the one that is different, then say why. Every book has a learning page, how-to-play notes for grown-ups, a make-your-own page, a certificate and the answers. Good for table time, therapy sessions, homework and quiet travel activities.",
    includes: [...LEVELS.map((l) => `Printable ${l}`), "16 puzzles, a learning page, a certificate and answers in every level", "Print as many copies as you need for your family or class"],
    forWho: WHO,
    previews: ["All six printables", "Level 2: Shapes and Sizes", "Level 3: Groups", "Level 5: Count It"],
    faq: [
      { q: "How do I use the printables?", a: "Unzip the download, open the level you want and print it on A4 paper. Laminate the pages and use a dry-wipe pen to use them again." },
      { q: "Can I print it on US Letter paper?", a: "Yes. Choose “Fit to page” in your printer settings." },
    ],
  },
};

export const puzzleCompleteBundle: Product = {
  id: "odd-one-out-circle-it-complete-set",
  title: "Odd One Out! + Circle It! · Every E-book & Printable",
  blurb: "Our whole picture puzzle library in one download: all 6 Odd One Out! levels as e-books and printables, plus Circle It! as an e-book and printable.",
  type: "Bundle",
  price: 9,
  emoji: "🧩",
  bg: "#fff3c4",
  pages: "7 e-books · 8 PDFs",
  format: "Interactive HTML e-books + printable PDFs",
  featured: true,
  look: "flat",
  image: cover("odd-one-out-circle-it-complete-set"),
  images: [cover("odd-one-out-circle-it-complete-set"), "/shop/circle-it-ebook/m2.jpg", "/shop/odd-one-out-level-3-ebook/m2.jpg", "/shop/circle-it-printable/m3.jpg"],
  words: ["Odd One Out!", "Circle It!", "6 levels", "Ages 3 to adult"],
  facts: [{ v: "15", l: "products" }, { v: "96", l: "puzzles" }, { v: "50", l: "questions" }],
  sold: {},
  details: {
    description: "Everything from our two picture puzzle series together. Odd One Out! builds thinking and talking skills over six levels: spot the picture that is different, then explain why. Circle It! teaches every, some, any and no words (everything, someone, anywhere, never) with pictures and four simple marks. You get every book as an interactive e-book to use on a screen and as a printable for the table.",
    includes: [
      "Odd One Out! Levels 1–6 as interactive e-books",
      "Odd One Out! Levels 1–6 as A4 printables",
      "Circle It! interactive e-book with 50 questions",
      "Circle It! 25-page printable in A4 and US Letter",
      "96 Odd One Out! puzzles and 50 Circle It! questions",
      "Certificates for every book",
    ],
    forWho: ["Families who want screen and paper practice", "Teachers and therapists with children of different ages", "Teens and adults learning English (Circle It! Level 2 pages)"],
    previews: ["The whole library", "Circle It! e-book", "Odd One Out! e-book", "Circle It! printable"],
    faq: [
      { q: "What do I get?", a: "One ZIP file with every Odd One Out! and Circle It! e-book and printable. Open the e-books in your browser and print the PDFs." },
      { q: "Is it cheaper than buying them one by one?", a: "Yes. The 15 products cost $15 separately; the bundle is $9." },
    ],
  },
};

export const puzzleBundles: Product[] = [puzzleCompleteBundle, oddOneOutEbookBundle, oddOneOutPrintableBundle];

/** What each bundle would cost bought one by one (for the "Save" badge). */
export const puzzleBundleItems: Record<string, string[]> = {
  [oddOneOutEbookBundle.id]: ooEbooks.map((p) => p.id),
  [oddOneOutPrintableBundle.id]: ooPrintables.map((p) => p.id),
  [puzzleCompleteBundle.id]: [...oddOneOutProducts, ...circleItProducts].map((p) => p.id),
};

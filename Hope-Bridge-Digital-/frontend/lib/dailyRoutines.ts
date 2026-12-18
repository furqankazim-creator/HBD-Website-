// "Daily Routines": four velcro picture routine books with Omar and Sara (Morning, Bedtime, School Day, Mealtime),
// each as an interactive e-book and a printable PDF. It has its own category in the shop.
// Images in /public/shop/<id>/ are rendered from the real books and PDFs. The download files are uploaded in the admin panel.
import type { Product } from "./products";

interface Routine {
  id: string;
  name: string;
  child: "Omar" | "Sara";
  book: string; // the book's own title
  bg: string;
  pdfPages: number;
  blurb: string;
  steps: string[];
}

const ROUTINES: Routine[] = [
  {
    id: "morning", name: "Morning", child: "Omar", book: "Good Morning, Omar!", bg: "#fff3c4", pdfPages: 15,
    blurb: "Omar gets ready for the day, from turning off his alarm to walking to school.",
    steps: ["Turn off the alarm", "Brush my teeth", "Wash and dry my face", "Button my shirt", "Put on my socks", "Tie my shoelaces", "Fill my water bottle", "Walk to school"],
  },
  {
    id: "bedtime", name: "Bedtime", child: "Sara", book: "Goodnight, Sara!", bg: "#ece6fb", pdfPages: 14,
    blurb: "Sara gets ready for bed, from washing her hands for dinner to switching off the lamp.",
    steps: ["Wash my hands", "Set the table", "Clothes in the basket", "Put on my pyjamas", "Brush my teeth", "Read a book", "Switch off the lamp"],
  },
  {
    id: "school-day", name: "School Day", child: "Sara", book: "Off to School, Sara!", bg: "#e3f2fd", pdfPages: 16,
    blurb: "Sara’s day at school, from packing her bag to jump rope at playtime.",
    steps: ["Pack my bag", "Wave goodbye", "Walk to school", "Pull out my chair", "Raise my hand", "Sharpen my pencil", "Draw a picture", "Open my lunchbox", "Play jump rope"],
  },
  {
    id: "mealtime", name: "Mealtime", child: "Omar", book: "Time to Eat, Omar!", bg: "#e8f5e9", pdfPages: 14,
    blurb: "Omar gets ready to eat, from putting away his toys to clearing his plate.",
    steps: ["Put away my toys", "Wash my hands", "Rinse my apple", "Blow on hot soup", "Eat my lunch", "Wipe my mouth", "Clear my plate"],
  },
];

const FOR_WHO = ["Autistic children and children with special needs", "Children who find changes and transitions hard", "Parents, teachers and therapists"];
const words = (r: Routine) => r.steps.slice(0, 3);

const ebooks: Product[] = ROUTINES.map((r) => {
  const id = `daily-routines-${r.id}-ebook`;
  const n = r.steps.length;
  return {
    id,
    title: `Daily Routines · ${r.name}: ${r.book} · Interactive E-book`,
    type: "eBook",
    blurb: `${r.blurb} Read each step, then tap the picture that shows it.`,
    price: 1,
    pages: `Interactive e-book · ${n} steps`,
    format: "HTML · opens in any browser",
    emoji: "🗓️",
    bg: r.bg,
    look: "flat",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((m) => `/shop/${id}/m${m}.jpg`),
    words: words(r),
    facts: [{ v: String(n), l: "routine steps" }, { v: "3", l: "pictures to choose from" }],
    sold: {},
    details: {
      description: `${r.book} is a picture routine book from our Daily Routines series. ${r.blurb} On each page the child reads a step (“First…”, “Next…”, “Then…”, “Last…”) and taps the matching picture. At the end they see the whole ${r.name.toLowerCase()} routine in order, as a picture schedule.`,
      includes: [
        `${n} routine steps with pictures of ${r.child}`,
        "Tap the right picture, with gentle feedback",
        "A “Meet Omar and Sara” page",
        `The whole routine in order at the end`,
        "Read-aloud button on every page",
      ],
      forWho: FOR_WHO,
      previews: ["Cover", "Meet Omar and Sara", "A step", "My routine"],
      faq: [{ q: "How do I open the e-book?", a: "Unzip the download and open the HTML file in your web browser. It works on a computer, tablet or phone, with no internet needed." }],
    },
  };
});

const printables: Product[] = ROUTINES.map((r) => {
  const id = `daily-routines-${r.id}-printable`;
  const n = r.steps.length;
  return {
    id,
    title: `Daily Routines · ${r.name}: ${r.book} · Printable`,
    type: "Printable",
    blurb: `${r.blurb} A velcro picture routine book with cut-out picture cards.`,
    price: 1,
    pages: `${r.pdfPages} pages`,
    format: "PDF · US Letter",
    emoji: "🗓️",
    bg: r.bg,
    look: "flat",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((m) => `/shop/${id}/m${m}.jpg`),
    words: words(r),
    facts: [{ v: String(n), l: "routine steps" }, { v: String(n * 2), l: "picture cards" }],
    sold: {},
    details: {
      description: `${r.book} is a velcro picture routine book from our Daily Routines series, to print and use at home or in class. ${r.blurb} The child reads each step, finds the matching picture card and sticks it in the box. The “My ${r.name} Routine” strip then works as a daily picture schedule: take each card off when that step is done.`,
      includes: [
        `${n} step pages, one step on each`,
        `A “My ${r.name} Routine” strip to use as a picture schedule`,
        `${n * 2} picture cards in two sizes (Set A for the pages, Set B for the strip)`,
        "How-to-use notes and a “Meet Omar and Sara” page",
      ],
      forWho: FOR_WHO,
      previews: ["Meet Omar and Sara and how to use", "Step pages", "My routine strip", "Picture cards"],
      faq: [
        { q: "What do I need?", a: "A printer, card stock if you have it, scissors and velcro dots. Laminating the pages and cards makes them last much longer." },
        { q: "Can I print it more than once?", a: "Yes. You may print copies for your own family or classroom." },
      ],
    },
  };
});

export const dailyRoutineProducts: Product[] = [...ebooks, ...printables];

const bundleId = "daily-routines-complete-set";
const bundleCover = `/shop/${bundleId}/bundle.jpg`;

export const dailyRoutinesBundle: Product = {
  id: bundleId,
  title: "Daily Routines Complete Set · 4 E-books & 4 Printables",
  blurb: "All four routine books with Omar and Sara, Morning, Bedtime, School Day and Mealtime, as interactive e-books and velcro printables.",
  type: "Bundle",
  price: 5,
  emoji: "🗓️",
  bg: "#fff3c4",
  pages: "4 e-books · 4 PDFs",
  format: "Interactive HTML e-books + printable PDFs",
  featured: true,
  look: "flat",
  image: bundleCover,
  images: [bundleCover, "/shop/daily-routines-morning-ebook/m3.jpg", "/shop/daily-routines-bedtime-printable/cover.jpg", "/shop/daily-routines-school-day-printable/m3.jpg"],
  words: ["Morning", "Bedtime", "School Day", "Mealtime"],
  facts: [{ v: "8", l: "products" }, { v: "31", l: "routine steps" }, { v: "62", l: "picture cards" }],
  sold: {},
  details: {
    description: "The whole Daily Routines series in one download. Each book walks through one part of the day in clear steps with Omar or Sara, so a child knows what comes first, next and last. Use the interactive e-books on a screen to practise, and print the velcro books and routine strips to use as picture schedules at home or at school.",
    includes: [
      ...ROUTINES.map((r) => `${r.name}: ${r.book} (e-book and printable)`),
      "4 routine strips to use as daily picture schedules",
      "62 picture cards in two sizes",
    ],
    forWho: FOR_WHO,
    previews: ["The whole set", "Morning e-book", "Bedtime printable", "School day routine strip"],
    faq: [{ q: "What do I get?", a: "One ZIP file with all four e-books (HTML, open in your browser) and all four printables (PDF, ready to print)." }],
  },
};

/** the products each Daily Routines bundle replaces, to work out its saving */
export const dailyRoutineBundleItems: Record<string, string[]> = { [bundleId]: dailyRoutineProducts.map((p) => p.id) };

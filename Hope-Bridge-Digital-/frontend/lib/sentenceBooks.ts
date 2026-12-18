// HopeBridge Digital Grammar Series · Sentences: 10 print-and-play storybooks with velcro word cards,
// plus the same 10 topics as interactive e-books.
// Pictures are made from the real PDFs and e-book in /public/shop/<id>/.
// The download files are uploaded in the admin panel (Shop → product → file).
import type { Product } from "./products";

type Spec = { key: string; label: string; sub: string; topic: string; words: string[]; rule: string; ask: string };

const specs: Spec[] = [
  { key: "statements", label: "Statements", sub: "Mano Sleeps.", topic: "statements", words: ["Mano", "Robbie", "Sara", "Milo", "Lola", "The soup", "Omar", "The rain", "The moon", "We"], ask: "who or what each statement is about", rule: "A statement is a telling sentence. It starts with a capital letter, often with who or what it is about, and ends with a full stop (.)." },
  { key: "questions", label: "Questions", sub: "Where Is Mano?", topic: "questions", words: ["Where", "Can", "What", "Why", "Does", "Who", "How", "Is", "When", "Will"], ask: "the word that starts each question", rule: "A question is an asking sentence. It often starts with an asking word (who, what, where, when, why, how) or a helping word (is, can, does, will) and ends with a question mark (?)." },
  { key: "exclamations", label: "Exclamations", sub: "What a Big Carrot!", topic: "exclamations", words: ["What", "How"], ask: "the word that starts each strong-feeling sentence", rule: "An exclamation shows a strong feeling, like surprise or joy. Many start with What or How, and they end with an exclamation mark (!)." },
  { key: "commands", label: "Commands", sub: "Throw the Ball, Please!", topic: "commands", words: ["Throw", "Watch", "Fly", "Tiptoe", "Run", "Look", "Drink", "Stay", "give", "Wave"], ask: "the bossy verb that tells someone what to do", rule: "A command tells someone to do something. It starts with a bossy verb (throw, look, stay), please makes it kind, and it ends with a full stop (.) or an exclamation mark (!)." },
  { key: "simple", label: "Simple", sub: "Mano Sleeps", topic: "simple sentences", words: ["sleeps", "runs", "flies", "walks", "looks", "is", "won", "falls", "shines", "love"], ask: "the doing word that makes one complete sentence", rule: "A simple sentence has one subject (who or what) and one verb (the doing or being word). It tells one complete idea: Mano sleeps." },
  { key: "fragments", label: "Fragments", sub: "Who Runs? Robbie Runs!", topic: "complete sentences and fragments", words: ["Robbie", "sleeps", "Sara", "eats", "The soup", "crosses", "fly", "The rain", "wave"], ask: "the missing part that turns a piece into a complete sentence", rule: "A complete sentence has a who-or-what (subject) and a doing or being word (verb). A fragment is only a piece: “Runs very fast.” Who? Add the missing part: Robbie runs very fast." },
  { key: "word-order", label: "Word Order", sub: "Robbie Runs Fast, Not Fast Runs Robbie", topic: "putting words in the right order", words: ["runs", "hay", "Sara", "is", "slowly", "Omar", "fast", "The birds", "our pets"], ask: "the word that puts the mixed-up words in order", rule: "In an English sentence the words go in order: who (subject), then the doing word (verb), then the rest. Robbie runs fast. In a question the verb can come first: Is Robbie fast?" },
  { key: "joining-and-but", label: "Joining with And But", sub: "Robbie Is Fast, but Milo Is Slow", topic: "joining words (and, but)", words: ["and", "but"], ask: "the joining word that fits: and or but", rule: "And joins two ideas that go together: Omar and Sara play ball. But joins two ideas that are different or surprising: Robbie is fast, but Milo is slow." },
  { key: "compound", label: "Compound", sub: "Robbie Is Fast, but Milo Is Slow", topic: "compound sentences (and, but, so, or)", words: ["and", "but", "so", "or"], ask: "the joining word that links two sentences", rule: "A compound sentence joins two simple sentences with a comma and a joining word: and, but, so, or. Robbie runs fast, but Milo walks slowly." },
  { key: "complex", label: "Complex", sub: "Mano Sleeps Because He Is Tired", topic: "complex sentences (because, when, until, while, although, after)", words: ["because", "until", "while", "when", "although", "after"], ask: "the linking word that joins the main idea to the extra part", rule: "A complex sentence has a main idea plus an extra part that cannot stand alone. A linking word starts the extra part: because, when, until, while, although, after." },
];

const TINT = "#eaf5ff";
/** The story name as a sentence: "Mano Sleeps" → "Mano Sleeps." */
const asSentence = (t: string) => (/[.!?]$/.test(t) ? t : `${t}.`);

const faq = [
  { q: "What do I need to make the book?", a: "A printer, card stock, a laminator or clear sticky film, velcro dots (rough and soft sides) and scissors. The word-card page inside the PDF has the three setup steps." },
  { q: "Who is it for?", a: "Early learners reading together with a grown-up. To make it easier, take one card off the page so there are only two to choose from. To make it harder, ask the child to say the word before picking a card." },
  { q: "How many word cards are there?", a: "30 cards in total, three for every fill-in page. Each card shows its page number, so they are easy to sort and put back." },
  { q: "No velcro. Can we still use it?", a: "Yes. The child can point to, circle or write the right word instead." },
  { q: "What paper size is it?", a: "US Letter, landscape. It also prints well on A4: choose “Fit to page” in the print settings." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. The PDF can be printed as many times as needed for one child or one classroom, but please do not resell or share the file." },
];

export const grammarSentenceProducts: Product[] = specs.map((s) => {
  const id = `grammar-sentences-${s.key}`;
  return {
    id,
    title: `Sentences: ${s.label}`,
    blurb: `${asSentence(s.sub)} A print-and-play storybook with 10 fill-in pages and 30 velcro word cards.`,
    type: "Printable",
    price: 1,
    emoji: "📘",
    bg: TINT,
    pages: "14 pages",
    format: "PDF · Print & velcro",
    look: "flat",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg`),
    details: {
      description: `“${s.sub}” is a print-and-play storybook from the HopeBridge Digital Grammar Series, written by Maria Saeed Akif. Omar, Sara and their pets star in 10 illustrated fill-in pages. On each page the child looks at the picture, picks ${s.ask} from three word cards and sticks it into the sentence with velcro. ${s.rule}`,
      includes: [
        "14-page printable PDF (US Letter, landscape)",
        "“Meet the characters” page with Omar, Sara and their pets",
        "10 illustrated fill-in story pages",
        "30 word cards to cut out and stick on with velcro",
        "Three word choices on every page",
        "A closing page that explains the rule in plain words",
      ],
      forWho: [
        "Parents reading with an early learner at home",
        "Teachers and teaching assistants",
        "Speech and language therapists",
      ],
      previews: ["Meet the characters and a fill-in page", "Fill-in pages", "The End: the rule in plain words", "Word cards"],
      faq,
    },
    words: s.words,
    facts: [
      { v: "14", l: "pages" },
      { v: "10", l: "fill-in pages" },
      { v: "30", l: "word cards" },
      { v: "3", l: "choices a page" },
    ],
    sold: {},
  } satisfies Product;
});

const ebookFaq = [
  { q: "How do I open the e-book?", a: "Download the HTML file and open it in any web browser (Chrome, Safari, Edge) on a computer or tablet. No app and no account are needed." },
  { q: "Can I print it?", a: "No. This book is made to be used on a screen: your child taps or drags a word into the sentence. For print-and-stick books, see the Sentences printables." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. Please do not resell or share the file." },
];

export const sentenceEbookProducts: Product[] = specs.map((s) => {
  const id = `sentences-${s.key}`;
  return {
    id,
    title: `Sentences: ${s.label} · E-book`,
    blurb: `${asSentence(s.sub)} An interactive e-book about ${s.topic}: 10 story pages, 3 choices on every page, read-aloud button.`,
    type: "eBook",
    price: 1,
    emoji: "💻",
    bg: TINT,
    pages: "10 story pages",
    format: "Interactive e-book · opens in your browser",
    look: "screen",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg`),
    details: {
      description: `“${s.sub}” is an interactive grammar storybook about ${s.topic}. Your child meets Omar, Sara and their pets, then reads 10 short story pages and picks ${s.ask} from 3 choices, tapping or dragging it into the sentence. Every sentence has a read-aloud button, and a finish screen shows the words they found. ${s.rule}`,
      includes: [
        "Interactive e-book with 10 illustrated story pages",
        "“Meet the characters” page: tap a friend to hear about them",
        "3 word choices on every page: tap or drag the right word into the sentence",
        "A read-aloud button for every sentence (uses your device’s voice)",
        "Kind feedback, hints after two tries and a star progress bar",
        "Finish screen that shows the words your child found",
        "Works in any web browser, with no app and no internet needed after download",
        "Full-screen mode and a sound on/off button",
      ],
      forWho: [
        "Parents reading with an early learner at home",
        "Teachers and teaching assistants",
        "Speech and language therapists",
      ],
      previews: ["Cover", "Meet the characters", "A story page, answered", "The End"],
      faq: ebookFaq,
    },
    words: s.words,
    facts: [
      { v: "10", l: "story pages" },
      { v: "3", l: "choices a page" },
      { v: "6", l: "characters" },
    ],
    sold: {},
  } satisfies Product;
});

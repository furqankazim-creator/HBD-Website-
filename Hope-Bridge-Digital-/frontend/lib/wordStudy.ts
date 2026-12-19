// HopeBridge Digital Grammar Series · Word Study: 17 interactive e-books with its own shop category.
// Pictures are made from the real e-books in /public/shop/<id>/.
// The download files are uploaded in the admin panel (Shop → product → file).
import type { Product } from "./products";

type Spec = { key: string; label: string; sub: string; about: string; words: string[]; ask: string; rule: string };

const specs: Spec[] = [
  { key: "alphabetical-order", label: "Alphabetical Order", sub: "A, B, C with Mano and Me", about: "ABC order", words: ["ball", "Mano", "sun", "apple", "Omar", "hay", "house", "medal", "sleep", "happy"], ask: "the word that fits in ABC order", rule: "Alphabetical (ABC) order puts words in the order of the alphabet. Look at the first letter: apple, ball, cat." },
  { key: "alphabetical-order-second-letter", label: "Alphabetical Order: Second Letter", sub: "Hand, Heart, Hug", about: "ABC order by the second letter", words: ["bell", "cloud", "sun", "map", "run", "Lola", "pink", "flower", "top", "hug"], ask: "the word that fits in ABC order", rule: "When words start with the same letter, look at the second letter: ball, bell, bowl (a, e, o)." },
  { key: "alphabetical-order-third-letter", label: "Alphabetical Order: Third Letter", sub: "Bag, Bat, Bay", about: "ABC order by the third letter", words: ["bay", "cap", "sail", "bird", "fin", "mop", "rat", "tiger", "lamb", "home"], ask: "the word that fits in ABC order", rule: "When words start with the same two letters, look at the third letter: bag, bat, bay (g, t, y)." },
  { key: "blends", label: "Blends", sub: "Tr-ee, Gr-ass, Bl-ue", about: "blends", words: ["tr", "gr", "bl", "st", "fl", "sl", "cl", "fr"], ask: "the blend that finishes the word", rule: "A blend is two consonants side by side where you hear both sounds, said quickly together: tr in tree, gr in grass, bl in blue." },
  { key: "compound-words", label: "Compound Words", sub: "Sunshine and Raindrops", about: "compound words", words: ["football", "bedtime", "raindrops", "sunshine", "treetop", "moonlight", "farmyard", "storybook", "playground", "weekend"], ask: "the compound word that fits", rule: "A compound word is two small words joined to make one new word: sun + shine = sunshine, foot + ball = football." },
  { key: "contractions", label: "Contractions", sub: "It’s a Sunny Day!", about: "contractions", words: ["doesn’t", "can’t", "it’s", "isn’t", "he’s", "won’t", "we’re", "they’re", "I’m", "let’s"], ask: "the contraction with the apostrophe in the right place", rule: "A contraction joins two words into one short word. The apostrophe (’) goes where letters are missing: is not → isn’t, I am → I’m." },
  { key: "homophones", label: "Homophones", sub: "Two, To, Too", about: "homophones", words: ["two", "to", "too", "sun", "ate", "won", "flowers", "tail", "hear", "our"], ask: "the right spelling for the meaning", rule: "Homophones sound the same but have different spellings and meanings: two (2), to (go to), too (also). Sun and son. Tail and tale." },
  { key: "opposites", label: "Opposites", sub: "Big and Small", about: "opposites", words: ["small", "slow", "hot", "asleep", "short", "happy", "wet", "night", "open", "goodbye"], ask: "the opposite word", rule: "Opposites are words that mean very different things: big and small, fast and slow, hot and cold." },
  { key: "plurals", label: "Plurals", sub: "Three Carrots for Robbie", about: "plurals with -s and -es", words: ["carrots", "boxes", "apples", "dishes", "flowers", "kites", "wishes", "birds", "mushrooms", "bowls"], ask: "the right plural spelling", rule: "A plural means more than one. Most words add -s: carrot → carrots. Words that end in s, sh, ch or x add -es: box → boxes." },
  { key: "prefixes", label: "Prefixes", sub: "Happy and Unhappy", about: "prefixes un- and re-", words: ["unhappy", "repaints", "unlocked", "unsafe", "rerun", "refilled", "unkind", "rereads", "unable", "replay"], ask: "the word with the right prefix", rule: "A prefix goes at the start of a word and changes its meaning. un- means not: unhappy = not happy. re- means again: repaint = paint again." },
  { key: "rhyming-words", label: "Rhyming Words", sub: "Run, Run in the Sun", about: "rhyming words", words: ["sun", "you", "go", "sky", "sad", "day", "silk", "song", "night", "done"], ask: "the word that rhymes", rule: "Rhyming words end with the same sound: run and sun, high and sky, bright and night." },
  { key: "short-and-long-vowels", label: "Short and Long Vowels", sub: "Cat or Cake?", about: "short and long vowel sounds", words: ["cake", "hat", "tree", "red", "kite", "fish", "home", "box", "cute", "hug"], ask: "the word with the short or long vowel sound", rule: "A short vowel makes its quick sound: c-a-t, f-i-sh. A long vowel says its name: cake, tree, kite. A silent e at the end often makes the vowel long." },
  { key: "silent-letters", label: "Silent Letters", sub: "Shh! The Quiet Letters", about: "silent letters", words: ["walk", "climb", "write", "knee", "lamb", "talk", "listen", "hour", "two", "know"], ask: "the silent letter in each word", rule: "A silent letter is written but not said: the k in knee, the b in lamb, the w in write and the l in walk." },
  { key: "suffixes", label: "Suffixes", sub: "Helpful Omar", about: "suffixes -ly, -er, -ful and -less", words: ["quickly", "slowly", "painter", "beautiful", "helpful", "fearless", "winner", "happily", "careful", "wonderful"], ask: "the word with the right suffix", rule: "A suffix goes at the end of a word: -ly tells how (quickly), -er names who does it (painter), -ful means full of (helpful), -less means without (fearless)." },
  { key: "syllables", label: "Syllables", sub: "Clap with Ma-no", about: "syllables", words: ["kite", "sun", "cow", "Ma·no", "car·rot", "Mon·day", "mush·room", "good·bye", "beau·ti·ful", "to·geth·er"], ask: "the number of claps (syllables) in each word", rule: "A syllable is one beat in a word. Clap as you say it: kite (1 clap), Ma·no (2 claps), beau·ti·ful (3 claps)." },
  { key: "synonyms", label: "Synonyms", sub: "Fast and Quick", about: "synonyms", words: ["quick", "large", "glad", "little", "tired", "beautiful", "soaked", "nice", "huge", "pals"], ask: "the word that means the same", rule: "Synonyms are words that mean the same or nearly the same: fast and quick, big and large, happy and glad." },
  { key: "vowels-and-consonants", label: "Vowels and Consonants", sub: "Find the Vowel with Mano", about: "vowels and consonants", words: ["cat", "sun", "red", "hop", "fish", "bell", "box", "big", "nap", "hug"], ask: "the vowel in each word", rule: "The vowels are a, e, i, o and u. All the other letters are consonants. Every word has a vowel: c-a-t, s-u-n, b-i-g." },
];

const TINT = "#e9f7e4";
const FOR_WHO = [
  "Parents reading with an early learner at home",
  "Teachers and teaching assistants",
  "Speech and language therapists",
];
const FAQ = [
  { q: "How do I open the e-book?", a: "Download the HTML file and open it in any web browser (Chrome, Safari, Edge) on a computer or tablet. No app and no account are needed." },
  { q: "Can I print it?", a: "No. This book is made to be used on a screen: your child taps or drags a word into the sentence." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. Please do not resell or share the file." },
];

export const isWordStudy = (p: Pick<Product, "id">) => p.id.startsWith("word-study-");

export const wordStudyProducts: Product[] = specs.map((s) => {
  const id = `word-study-${s.key}`;
  return {
    id,
    title: `Word Study: ${s.label} · E-book`,
    blurb: `${s.sub}. An interactive e-book about ${s.about}: 10 story pages, 3 choices on every page, read-aloud button.`,
    type: "eBook",
    price: 1,
    emoji: "🔤",
    bg: TINT,
    pages: "10 story pages",
    format: "Interactive e-book · opens in your browser",
    look: "screen",
    image: `/shop/${id}/cover.jpg`,
    images: [1, 2, 3, 4].map((n) => `/shop/${id}/m${n}.jpg`),
    details: {
      description: `“${s.sub}” is an interactive storybook from the HopeBridge Digital Grammar Series, written by Maria Saeed Akif. Your child meets Omar, Sara and their pets, then reads 10 short story pages and picks ${s.ask} from 3 choices, tapping or dragging it into the sentence. Every sentence has a read-aloud button, and a finish screen shows all the words they found. ${s.rule}`,
      includes: [
        "Interactive e-book with 10 illustrated story pages",
        "“Meet the characters” page: tap a friend to hear about them",
        "3 choices on every page: tap or drag the right one into the sentence",
        "A read-aloud button for every sentence (uses your device’s voice)",
        "Kind feedback, hints after two tries and a star progress bar",
        "Finish screen with the rule in plain words",
        "Works in any web browser, with no app and no internet needed after download",
        "Full-screen mode and a sound on/off button",
      ],
      forWho: FOR_WHO,
      previews: ["Cover", "Meet the characters", "A story page, answered", "The End"],
      faq: FAQ,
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

const bundleId = "word-study-complete-set";
const bundleCover = `/shop/${bundleId}/bundle.jpg`;

export const wordStudyBundle: Product = {
  id: bundleId,
  title: "Word Study Complete Set · 17 E-books",
  blurb: "All 17 Word Study e-books: ABC order, vowels, blends, syllables, rhymes, silent letters, compound words, contractions, homophones, synonyms, opposites, plurals, prefixes and suffixes.",
  type: "Bundle",
  price: 5,
  emoji: "🔤",
  bg: TINT,
  pages: "17 e-books · 170 story pages",
  format: "Interactive HTML e-books",
  featured: true,
  look: "screen",
  image: bundleCover,
  images: [bundleCover, "/shop/word-study-syllables/m3.jpg", "/shop/word-study-contractions/m3.jpg", "/shop/word-study-short-and-long-vowels/m4.jpg"],
  words: specs.map((s) => s.label.replace("Alphabetical Order: ", "ABC: ")),
  facts: [{ v: "17", l: "e-books" }, { v: "170", l: "story pages" }, { v: "6", l: "characters" }],
  sold: {},
  details: {
    description: "The whole Word Study series in one download. In every book your child reads 10 short story pages with Omar, Sara and their pets and picks the right answer from three choices: ABC order (first, second and third letter), vowels and consonants, short and long vowels, blends, syllables, rhyming words, silent letters, compound words, contractions, homophones, synonyms, opposites, plurals, prefixes and suffixes. Each book ends with the rule in plain words.",
    includes: specs.map((s) => `Word Study: ${s.label} (“${s.sub}”)`),
    forWho: FOR_WHO,
    previews: ["The whole set", "Syllables story page", "Contractions story page", "Short and Long Vowels: The End"],
    faq: [
      { q: "What do I get?", a: "One ZIP file with all 17 e-books. Each is an HTML file that opens in any web browser, with no app needed." },
      ...FAQ.slice(1),
    ],
  },
};

/** the products the Word Study bundle replaces, to work out its saving */
export const wordStudyBundleItems: Record<string, string[]> = { [bundleId]: wordStudyProducts.map((p) => p.id) };

// ---------- the same 17 topics as print-and-play storybooks with velcro word cards
const PRINT_FAQ = [
  { q: "What do I need to make the book?", a: "A printer, card stock, a laminator or clear sticky film, velcro dots (rough and soft sides) and scissors. The word-card page inside the PDF has the three setup steps." },
  { q: "Who is it for?", a: "Early learners reading together with a grown-up. To make it easier, take one card off the page so there are only two to choose from. To make it harder, ask the child to say the whole sentence before picking a card." },
  { q: "How many word cards are there?", a: "30 cards in total, three for every fill-in page. Each card shows its page number, so they are easy to sort and put back." },
  { q: "No velcro. Can we still use it?", a: "Yes. The child can point to, circle or write the right word instead." },
  { q: "What paper size is it?", a: "US Letter, landscape. It also prints well on A4: choose “Fit to page” in the print settings." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. The PDF can be printed as many times as needed for one child or one classroom, but please do not resell or share the file." },
];

export const wordStudyPrintableProducts: Product[] = specs.map((s) => {
  const id = `word-study-printable-${s.key}`;
  return {
    id,
    title: `Word Study: ${s.label}`,
    blurb: `${s.sub}. A print-and-play storybook about ${s.about} with 10 fill-in pages and 30 velcro word cards.`.replace(/([?!])\./, "$1"),
    type: "Printable",
    price: 1,
    emoji: "🔤",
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
        "Three choices on every page",
        "A closing page with the rule in plain words",
      ],
      forWho: FOR_WHO,
      previews: ["Meet the characters and a fill-in page", "Fill-in pages", "The End: the rule in plain words", "Word cards"],
      faq: PRINT_FAQ,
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

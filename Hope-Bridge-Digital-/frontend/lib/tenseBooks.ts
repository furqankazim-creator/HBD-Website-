// HopeBridge Digital Grammar Series · Tenses: 13 print-and-play storybooks with velcro word cards.
// Pictures are made from the real PDFs in /public/shop/<id>/.
// The download files are uploaded in the admin panel (Shop → product → file).
import type { Product } from "./products";

type Spec = { key: string; label: string; sub: string; words: string[]; ask: string; rule: string };

// The rule is the one printed on each book's closing page.
const specs: Spec[] = [
  { key: "simple-present", label: "Simple Present", sub: "Every Day in the Park", words: ["runs", "sleeps", "eats", "wave", "walks", "fly", "drinks", "swim", "plays", "love"], ask: "the verb that tells what happens every day", rule: "The simple present tells what happens every day or always. With he, she or it, add -s: Robbie runs. With we, they or two names, no -s: The birds fly." },
  { key: "present-continuous", label: "Present Continuous", sub: "Look! Robbie Is Running", words: ["running", "sleeping", "eating", "flying", "waving", "raining", "swimming", "holding", "playing"], ask: "the -ing word that tells what is happening now", rule: "The present continuous tells what is happening now: is, are or am + a doing word with -ing. Look! Robbie is running." },
  { key: "present-perfect", label: "Present Perfect", sub: "Hooray! Milo Has Won!", words: ["won", "fallen", "lost", "painted", "jumped", "started", "given", "counted", "flown"], ask: "the past word that goes after has or have", rule: "The present perfect tells what has just happened: has or have + a past word. Milo has won! The birds have flown." },
  { key: "present-perfect-continuous", label: "Present Perfect Continuous", sub: "Robbie Has Been Running", words: ["sleeping", "running", "raining", "eating", "walking", "flying", "painting", "playing", "having"], ask: "the -ing word that goes after has been or have been", rule: "The present perfect continuous tells what started before and is still going on now: has been / have been + a doing word with -ing. Robbie has been running for ten minutes." },
  { key: "simple-past", label: "Simple Past", sub: "What Happened Yesterday?", words: ["slept", "ate", "won", "flew", "rained", "jumped", "painted", "shone", "found", "had"], ask: "the past word that tells what happened", rule: "The simple past tells what happened before now. Many verbs add -ed (jump → jumped). Some change in a special way (sleep → slept, win → won)." },
  { key: "past-continuous", label: "Past Continuous", sub: "What Were They Doing?", words: ["was", "were"], ask: "was or were, to tell what was happening", rule: "The past continuous tells what was happening in the past: was or were + a doing word with -ing. Use was for one, were for two or more: Robbie was running. The birds were flying." },
  { key: "past-perfect", label: "Past Perfect", sub: "Mano Had Fallen Asleep", words: ["fallen", "visited", "eaten", "landed", "played", "won", "boiled", "walked", "painted", "had"], ask: "the past word that goes after had", rule: "The past perfect tells what had already happened before something else in the past: had + a past word. When Sara came home, Mano had fallen asleep." },
  { key: "past-perfect-continuous", label: "Past Perfect Continuous", sub: "Mano Had Been Sleeping", words: ["sleeping", "running", "raining", "eating", "walking", "flying", "painting", "cooking", "practising", "having"], ask: "the -ing word that goes after had been", rule: "The past perfect continuous tells what had been going on for a while before something else happened in the past: had been + a doing word with -ing. Mano had been sleeping when Omar came home." },
  { key: "simple-future", label: "Simple Future", sub: "Tomorrow We Will Play", words: ["run", "sleep", "eat", "fly", "give", "be", "win", "have", "count"], ask: "the verb that goes after will", rule: "The simple future tells what will happen later: will + a doing word with no -s or -ed. Tomorrow, Robbie will run." },
  { key: "future-continuous", label: "Future Continuous", sub: "This Time Tomorrow", words: ["running", "sleeping", "eating", "flying", "raining", "walking", "dancing", "playing"], ask: "the -ing word that goes after will be", rule: "The future continuous tells what will be happening at a time later on: will be + a doing word with -ing. This time tomorrow, Robbie will be running." },
  { key: "future-perfect", label: "Future Perfect", sub: "By Bedtime", words: ["slept", "eaten", "painted", "reached", "stopped", "pulled", "drunk", "won", "had"], ask: "the past word that goes after will have", rule: "The future perfect tells what will be finished by a time later on: will have + a past word. By bedtime, Mano will have slept all day!" },
  { key: "future-perfect-continuous", label: "Future Perfect Continuous", sub: "By Bedtime, We Will Have Been Playing", words: ["sleeping", "running", "raining", "eating", "walking", "flying", "painting", "playing", "having"], ask: "the -ing word that goes after will have been", rule: "The future perfect continuous tells how long something will have been going on by a time later on: will have been + a doing word with -ing. By noon, Robbie will have been running for an hour." },
  { key: "mixed-review", label: "Mixed Review", sub: "Yesterday, Today and Tomorrow", words: ["ate", "is sleeping", "will fly", "eats", "won", "is raining", "crossed", "will be", "is painting", "wave"], ask: "the verb that fits the time word: past, now, every day or future", rule: "Time words tell you which tense to use. Yesterday, last week → past (ate, won). Look! Now → present continuous (is sleeping). Every day → simple present (eats). Tomorrow, next year → future (will fly). Just → present perfect (has crossed)." },
];

const TINT = "#fff1dc";

const faq = [
  { q: "What do I need to make the book?", a: "A printer, card stock, a laminator or clear sticky film, velcro dots (rough and soft sides) and scissors. The word-card page inside the PDF has the three setup steps." },
  { q: "Who is it for?", a: "Early learners reading together with a grown-up. To make it easier, take one card off the page so there are only two to choose from. To make it harder, ask the child to say the whole sentence before picking a card." },
  { q: "How many word cards are there?", a: "30 cards in total, three for every fill-in page. Each card shows its page number, so they are easy to sort and put back." },
  { q: "No velcro. Can we still use it?", a: "Yes. The child can point to, circle or write the right word instead." },
  { q: "What paper size is it?", a: "US Letter, landscape. It also prints well on A4: choose “Fit to page” in the print settings." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. The PDF can be printed as many times as needed for one child or one classroom, but please do not resell or share the file." },
];

export const grammarTenseProducts: Product[] = specs.map((s) => {
  const id = `grammar-tenses-${s.key}`;
  return {
    id,
    title: `Tenses: ${s.label}`,
    blurb: `${s.sub}. A print-and-play storybook with 10 fill-in pages and 30 velcro word cards.`.replace(/([?!])\./, "$1"),
    type: "Printable",
    price: 1,
    emoji: "⏳",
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
        "A closing page that explains the tense in plain words",
      ],
      forWho: [
        "Parents reading with an early learner at home",
        "Teachers and teaching assistants",
        "Speech and language therapists",
      ],
      previews: ["Meet the characters and a fill-in page", "Fill-in pages", "The End: the tense in plain words", "Word cards"],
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

// ---------- the same tenses as interactive e-books (Future Continuous has no e-book yet)
const EBOOK_KEYS = ["simple-present", "present-continuous", "present-perfect", "present-perfect-continuous", "simple-past", "past-continuous", "past-perfect", "past-perfect-continuous", "simple-future", "future-continuous", "future-perfect", "future-perfect-continuous", "mixed-review"];

const ebookFaq = [
  { q: "How do I open the e-book?", a: "Download the HTML file and open it in any web browser (Chrome, Safari, Edge) on a computer or tablet. No app and no account are needed." },
  { q: "Can I print it?", a: "No. This book is made to be used on a screen: your child taps or drags a word into the sentence. For print-and-stick books, see the Tenses printables." },
  { q: "How do I get my file?", a: "After checkout a secure download link appears on the page and is sent by email. Please do not resell or share the file." },
];

export const tenseEbookProducts: Product[] = specs.filter((s) => EBOOK_KEYS.includes(s.key)).map((s) => {
  const id = `tenses-${s.key}`;
  const topic = s.key === "mixed-review" ? "choosing the right tense" : `the ${s.label.toLowerCase()} tense`;
  return {
    id,
    title: `Tenses: ${s.label} · E-book`,
    blurb: `${s.sub}. An interactive e-book about ${topic}: 10 story pages, 3 choices on every page, read-aloud button.`.replace(/([?!])\./, "$1"),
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
      description: `“${s.sub}” is an interactive grammar storybook about ${topic}, written by Maria Saeed Akif. Your child meets Omar, Sara and their pets, then reads 10 short story pages and picks ${s.ask} from 3 choices, tapping or dragging it into the sentence. Every sentence has a read-aloud button, and a finish screen shows the words they found. ${s.rule}`,
      includes: [
        "Interactive e-book with 10 illustrated story pages",
        "“Meet the characters” page: tap a friend to hear about them",
        "3 word choices on every page: tap or drag the right word into the sentence",
        "A read-aloud button for every sentence (uses your device’s voice)",
        "Kind feedback, hints after two tries and a star progress bar",
        "Finish screen that shows the words your child found and the tense rule",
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

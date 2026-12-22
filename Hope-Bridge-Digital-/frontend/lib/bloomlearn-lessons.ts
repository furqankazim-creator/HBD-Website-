/**
 * BloomLearn video lessons shown on the website. Science has real recorded videos;
 * Math and English show animated previews, marked "Coming soon", until their videos are added here.
 *
 * A lesson plays like a real explainer video: a title card, then stages. Each stage has a short
 * paragraph (`lines`), narrated one sentence at a time with captions in English or Arabic.
 * Items in the scene appear on the sentence that mentions them (`on`), the camera slowly
 * moves, and stages cross-fade into each other.
 *
 * To use a real recorded video instead, put the file in `frontend/public/videos/`, set
 * `videoSrc: "/videos/your-file.mp4"` on the lesson, and give every scene an `at` time
 * (in seconds) where that stage starts in the video. The stages, captions and question
 * then follow the real video.
 */

export type Subject = "science" | "math" | "english";
export type Bilingual = { en: string; ar: string };

/** Scene backdrops, drawn with CSS gradients. */
export type SceneBg = "garden" | "soil" | "sea" | "sky" | "desert" | "board" | "room";

/** Gentle motions available to scene items (all switch off in Calm mode). */
export type Motion = "pop" | "grow" | "rise" | "rain" | "away" | "drift" | "glow" | "slide";

export type SceneItem = {
  /** An emoji, or "roots" to draw plant roots. Leave out when this item is a `label`. */
  e?: string;
  /** A text label shown as a pill, in the caption language. */
  label?: Bilingual;
  /** Centre of the item, in % of the frame. */
  x: number;
  y: number;
  /** Size, in % of the frame width (labels ignore it). */
  s?: number;
  m?: Motion;
  /** Motion delay in seconds. */
  d?: number;
  z?: number;
  /** Sentence (0-based) on which the item appears. Default: from the start of the stage. */
  on?: number;
  /** Sentence on which the item disappears. */
  off?: number;
};

export type Scene = {
  bg: SceneBg;
  /** Stage name, also the key word the stage teaches. */
  title: Bilingual;
  /** The stage's paragraph, one sentence per entry. */
  lines: Bilingual[];
  items: SceneItem[];
  /** Large on-screen text (a sum, a letter...), changing on the given sentence. */
  big?: { t: string; on?: number }[];
  /** Start time in a real video (only used with `videoSrc`). */
  at?: number;
};

export type Lesson = {
  id: string;
  subject: Subject;
  grade: Bilingual;
  chapter: { n: number } & Bilingual;
  title: Bilingual;
  /** Emoji shown on the lesson card and title card. */
  thumb: string;
  scenes: Scene[];
  quiz: { q: Bilingual; options: Bilingual[]; answer: number };
  /** Optional real video file; see the note at the top of this file. */
  videoSrc?: string;
  /** Picture for the lesson card and the paused video (a frame from the real video). */
  poster?: string;
  /** Length of the real video in seconds, so the last stage runs to the end. */
  videoLength?: number;
  /** The real video already shows captions in this language, so the player does not add its own. */
  burnedCaptions?: "en" | "ar";
  /** An animated preview shown until the subject's real video lessons are ready ("Coming soon"). */
  preview?: boolean;
};

export const subjects: { id: Subject; label: Bilingual; emoji: string }[] = [
  { id: "science", label: { en: "Science", ar: "العلوم" }, emoji: "🔬" },
  { id: "math", label: { en: "Math", ar: "الرياضيات" }, emoji: "➗" },
  { id: "english", label: { en: "English", ar: "اللغة الإنجليزية" }, emoji: "🔤" },
];

const g3 = { en: "Grade 3", ar: "الصف الثالث" };
const g1 = { en: "Grade 1", ar: "الصف الأول" };
const L = (en: string, ar: string): Bilingual => ({ en, ar });

/** A row of `n` identical items, centred on `cx`. */
function row(e: string, n: number, y: number, s: number, gap: number, cx = 50, extra: Partial<SceneItem> = {}): SceneItem[] {
  const start = cx - ((n - 1) * gap) / 2;
  return Array.from({ length: n }, (_, i) => ({ e, x: start + i * gap, y, s, d: extra.m ? i * 0.18 : undefined, ...extra }));
}

export const lessons: Lesson[] = [
  /* ──────────────────── Science: real recorded video lessons ──────────────────── */
  {
    id: "sci-video-water-saudi",
    subject: "science",
    grade: g3,
    chapter: { n: 9, ...L("Water & States of Matter", "الماء وحالات المادة") },
    title: L("Where our water comes from in Saudi Arabia", "من أين يأتي ماؤنا في المملكة العربية السعودية"),
    thumb: "🚰",
    videoSrc: "/videos/bloomlearn/science-water-in-saudi-arabia.mp4",
    poster: "/videos/bloomlearn/science-water-in-saudi-arabia.jpg",
    videoLength: 90,
    burnedCaptions: "en",
    scenes: [
      { at: 0, bg: "desert", items: [], title: L("No rivers", "لا أنهار"), lines: [L("Saudi Arabia has no rivers that flow all year.", "لا توجد في المملكة العربية السعودية أنهار تجري طوال العام.")] },
      { at: 10, bg: "sea", items: [], title: L("Water from the sea", "ماء من البحر"), lines: [L("Much of Saudi Arabia's drinking water comes from the sea.", "يأتي كثير من مياه الشرب في المملكة العربية السعودية من البحر.")] },
      { at: 20, bg: "sea", items: [], title: L("Desalination", "تحلية المياه"), lines: [L("Removing salt from seawater to make fresh water is called desalination.", "إزالة الملح من ماء البحر لصنع ماء عذب تُسمّى تحلية المياه.")] },
      { at: 30, bg: "sea", items: [], title: L("A world leader", "الأولى في العالم"), lines: [L("Saudi Arabia makes more desalinated water than any other country.", "تنتج المملكة العربية السعودية مياهًا محلّاة أكثر من أيّ دولة أخرى.")] },
      { at: 40, bg: "desert", items: [], title: L("Wells", "الآبار"), lines: [L("Wells pump water up from deep underground.", "تضخّ الآبار الماء من أعماق الأرض.")] },
      { at: 50, bg: "desert", items: [], title: L("Groundwater", "المياه الجوفية"), lines: [L("Some groundwater under the desert is thousands of years old.", "بعض المياه الجوفية تحت الصحراء عمرها آلاف السنين.")] },
      { at: 60, bg: "garden", items: [], title: L("Dams", "السدود"), lines: [L("Dams catch rainwater in wadis so the water can be stored and used.", "تحجز السدودُ مياهَ الأمطار في الأودية لتُخزَّن وتُستخدم.")] },
      { at: 70, bg: "desert", items: [], title: L("Pipelines", "خطوط الأنابيب"), lines: [L("Long pipes carry fresh water from the coast to cities far inland, like Riyadh.", "تنقل أنابيب طويلة الماء العذب من الساحل إلى مدن بعيدة في الداخل، مثل الرياض.")] },
      { at: 80, bg: "room", items: [], title: L("The kitchen tap", "صنبور المطبخ"), lines: [L("Water from a kitchen tap has often travelled a long way.", "غالبًا ما يكون ماء صنبور المطبخ قد قطع رحلة طويلة.")] },
    ],
    quiz: {
      q: L("What do we call removing salt from seawater to make fresh water?", "ماذا نسمّي إزالة الملح من ماء البحر لصنع ماء عذب؟"),
      options: [L("Desalination", "تحلية المياه"), L("Evaporation", "التبخّر"), L("Rain", "المطر")],
      answer: 0,
    },
  },
  {
    id: "sci-video-eyes",
    subject: "science",
    grade: g3,
    chapter: { n: 2, ...L("Light & Our Senses", "الضوء وحواسّنا") },
    title: L("Our eyes, and staying safe in sunlight", "أعيننا، والأمان في ضوء الشمس"),
    thumb: "👁️",
    videoSrc: "/videos/bloomlearn/science-our-eyes.mp4",
    poster: "/videos/bloomlearn/science-our-eyes.jpg",
    videoLength: 90,
    burnedCaptions: "en",
    scenes: [
      { at: 0, bg: "room", items: [], title: L("The pupil", "البؤبؤ"), lines: [L("Light enters the eye through a small black opening called the pupil.", "يدخل الضوء إلى العين من فتحة سوداء صغيرة تُسمّى البؤبؤ.")] },
      { at: 10, bg: "room", items: [], title: L("Bright and dim light", "الضوء الساطع والخافت"), lines: [L("The pupil gets smaller in bright light and bigger in dim light.", "يصغر البؤبؤ في الضوء الساطع ويكبر في الضوء الخافت.")] },
      { at: 20, bg: "room", items: [], title: L("The lens", "العدسة"), lines: [L("A lens inside the eye focuses light into a clear picture.", "تجمع عدسةٌ داخل العين الضوءَ لتكوّن صورة واضحة.")] },
      { at: 30, bg: "room", items: [], title: L("From eye to brain", "من العين إلى الدماغ"), lines: [L("A nerve carries messages from the eye to the brain, and the brain makes the picture.", "ينقل عصبٌ الرسائلَ من العين إلى الدماغ، والدماغ يكوّن الصورة.")] },
      { at: 40, bg: "garden", items: [], title: L("Never look at the sun", "لا تنظر إلى الشمس"), lines: [L("Never look straight at the sun, because sunlight can damage your eyes.", "لا تنظر أبدًا إلى الشمس مباشرة، لأن ضوءها قد يؤذي عينيك.")] },
      { at: 50, bg: "sea", items: [], title: L("Sunglasses", "النظارات الشمسية"), lines: [L("Sunglasses protect the eyes from bright sunlight.", "تحمي النظاراتُ الشمسية العينين من ضوء الشمس الساطع.")] },
      { at: 60, bg: "garden", items: [], title: L("A sun hat", "قبعة الشمس"), lines: [L("A hat with a brim shades the eyes from the sun.", "تظلّل القبعةُ ذات الحافة العينين من الشمس.")] },
      { at: 70, bg: "room", items: [], title: L("Torches and lasers", "المصابيح والليزر"), lines: [L("Never shine a torch or a laser into anyone's eyes.", "لا توجّه أبدًا ضوء مصباح يدوي أو ليزر إلى عيني أحد.")] },
      { at: 80, bg: "room", items: [], title: L("Good light for reading", "ضوء جيد للقراءة"), lines: [L("Reading in good light keeps the eyes comfortable.", "القراءة في ضوء جيد تريح العينين.")] },
    ],
    quiz: {
      q: L("What protects the eyes from bright sunlight?", "ما الذي يحمي العينين من ضوء الشمس الساطع؟"),
      options: [L("Sunglasses", "النظارات الشمسية"), L("Gloves", "القفازات"), L("A scarf", "الوشاح")],
      answer: 0,
    },
  },
  {
    id: "sci-video-materials-magnets",
    subject: "science",
    grade: g3,
    chapter: { n: 5, ...L("Materials & Magnets", "المواد والمغناطيس") },
    title: L("Just right for the job: materials and magnets", "المادة المناسبة للمهمة: المواد والمغناطيس"),
    thumb: "🧲",
    videoSrc: "/videos/bloomlearn/science-materials-and-magnets.mp4",
    poster: "/videos/bloomlearn/science-materials-and-magnets.jpg",
    videoLength: 60,
    burnedCaptions: "en",
    scenes: [
      { at: 0, bg: "sky", items: [], title: L("Felt keeps us warm", "اللبّاد يدفّئنا"), lines: [L("A thick felt coat keeps a child warm, because felt is a good insulator.", "يُبقي معطفُ اللبّاد السميك الطفلَ دافئًا، لأن اللبّاد عازل جيد.")] },
      { at: 10, bg: "room", items: [], title: L("Cloth soaks up", "القماش يمتصّ"), lines: [L("A cloth soaks up spilled juice from the table, because fabric is absorbent.", "تمتصّ قطعةُ القماش العصيرَ المسكوب عن الطاولة، لأن القماش مادة ماصّة.")] },
      { at: 20, bg: "garden", items: [], title: L("The wrong material", "المادة غير المناسبة"), lines: [L("A paper windscreen on a toy car tears in the rain, so paper is the wrong material for the job.", "يتمزّق الزجاج الأمامي الورقي لسيارة اللعبة تحت المطر، فالورق ليس المادة المناسبة لهذه المهمة.")] },
      { at: 30, bg: "room", items: [], title: L("Fridge magnets", "مغناطيس الثلاجة"), lines: [L("A fridge magnet sticks to the steel door of a fridge.", "يلتصق مغناطيس الثلاجة بباب الثلاجة المصنوع من الفولاذ.")] },
      { at: 40, bg: "room", items: [], title: L("Magnetic or not?", "ينجذب أم لا؟"), lines: [L("A magnet pulls a steel paper clip, while a wooden pencil stays still on the desk.", "يجذب المغناطيسُ مشبكَ الورق الفولاذي، بينما يبقى القلم الخشبي ساكنًا على المكتب.")] },
      { at: 50, bg: "room", items: [], title: L("North and south poles", "القطبان الشمالي والجنوبي"), lines: [L("Two magnets snap together when a north pole meets a south pole.", "يلتصق مغناطيسان معًا عندما يلتقي قطب شمالي بقطب جنوبي.")] },
    ],
    quiz: {
      q: L("What happens when a north pole meets a south pole?", "ماذا يحدث عندما يلتقي قطب شمالي بقطب جنوبي؟"),
      options: [L("The magnets snap together", "يلتصق المغناطيسان معًا"), L("The magnets push apart", "يتنافر المغناطيسان"), L("Nothing happens", "لا يحدث شيء")],
      answer: 0,
    },
  },

  /* Math and English: animated previews until their real videos are ready. */
  /* ───────────────────────────── Math ───────────────────────────── */
  {
    id: "math-add-subtract",
    subject: "math",
    preview: true,
    grade: g1,
    chapter: { n: 3, ...L("Adding & Taking Away", "الجمع والطرح") },
    title: L("Adding and taking away", "الجمع والطرح"),
    thumb: "🍊",
    scenes: [
      {
        bg: "board",
        title: L("Counting", "العدّ"),
        lines: [
          L("Let's count the oranges together: one, two.", "لنعدّ البرتقال معًا: واحد، اثنان."),
          L("We have two oranges.", "لدينا برتقالتان."),
          L("Now look, three more oranges are coming!", "انظر الآن، ثلاث برتقالات أخرى قادمة!"),
        ],
        big: [{ t: "2", on: 1 }],
        items: [...row("🍊", 2, 66, 11, 12, 28, { m: "pop" }), ...row("🍊", 3, 66, 11, 12, 70, { m: "slide", on: 2 })],
      },
      {
        bg: "board",
        title: L("Adding", "الجمع"),
        lines: [
          L("When we put groups together, we are adding.", "عندما نضع المجموعات معًا، فنحن نجمع."),
          L("Two oranges plus three oranges. Let's count them all: one, two, three, four, five.", "برتقالتان زائد ثلاث برتقالات. لنعدّها كلّها: واحد، اثنان، ثلاثة، أربعة، خمسة."),
          L("Two plus three equals five!", "اثنان زائد ثلاثة يساوي خمسة!"),
        ],
        big: [{ t: "2 + 3" }, { t: "2 + 3 = ?", on: 1 }, { t: "2 + 3 = 5", on: 2 }],
        items: [...row("🍊", 2, 66, 11, 12, 28), ...row("🍊", 3, 66, 11, 12, 70), ...row("⭐", 5, 84, 3.5, 12, 50, { m: "pop", on: 1 })],
      },
      {
        bg: "sky",
        title: L("Taking away", "الطرح"),
        lines: [
          L("Now look at these five balloons.", "انظر الآن إلى هذه البالونات الخمس."),
          L("Oh no! Two balloons fly away into the sky.", "أوه! طارت بالونتان بعيدًا في السماء."),
          L("When some things go away, we are taking away. We call it subtracting.", "عندما يذهب بعض الأشياء بعيدًا، فنحن نأخذ منها. ونسمّي ذلك الطرح."),
        ],
        big: [{ t: "5" }, { t: "5 − 2", on: 1 }],
        items: [
          ...row("🎈", 3, 62, 11, 12, 34, { m: "pop" }),
          ...row("🎈", 2, 62, 11, 12, 76, { m: "pop", off: 1 }),
          ...row("🎈", 2, 62, 11, 12, 76, { m: "away", on: 1 }),
        ],
      },
      {
        bg: "sky",
        title: L("What is left?", "كم بقي؟"),
        lines: [
          L("Let's count the balloons that are left: one, two, three.", "لنعدّ البالونات الباقية: واحد، اثنان، ثلاثة."),
          L("Five take away two leaves three.", "خمسة ناقص اثنين يساوي ثلاثة."),
          L("Adding puts things together, and taking away leaves fewer.", "الجمع يضمّ الأشياء معًا، والطرح يجعلها أقلّ."),
        ],
        big: [{ t: "5 − 2 = ?" }, { t: "5 − 2 = 3", on: 1 }],
        items: [...row("🎈", 3, 62, 11, 12, 50, { m: "glow" }), { e: "➕", x: 18, y: 24, s: 9, m: "pop", on: 2 }, { e: "➖", x: 82, y: 24, s: 9, m: "pop", on: 2 }],
      },
    ],
    quiz: {
      q: L("What is 5 − 2?", "كم يساوي ٥ − ٢؟"),
      options: [L("2", "٢"), L("7", "٧"), L("3", "٣")],
      answer: 2,
    },
  },
  {
    id: "math-shapes",
    subject: "math",
    preview: true,
    grade: g1,
    chapter: { n: 6, ...L("Shapes", "الأشكال") },
    title: L("Shapes around us", "الأشكال من حولنا"),
    thumb: "🔺",
    scenes: [
      {
        bg: "board",
        title: L("Circle", "الدائرة"),
        lines: [
          L("This is a circle. It is round and has no corners.", "هذه دائرة. إنّها مستديرة وليس لها زوايا."),
          L("A clock is shaped like a circle.", "الساعة على شكل دائرة."),
          L("A plate and a cookie are circles too.", "والطبق والبسكويتة على شكل دائرة أيضًا."),
        ],
        big: [{ t: "circle" }],
        items: [
          { e: "🟡", x: 50, y: 62, s: 16, m: "pop" },
          { e: "🕐", x: 22, y: 66, s: 12, m: "pop", on: 1 },
          { e: "🍽️", x: 78, y: 66, s: 12, m: "pop", on: 2 },
          { e: "🍪", x: 78, y: 40, s: 8, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("Square", "المربّع"),
        lines: [
          L("This is a square. It has four straight sides.", "هذا مربّع. له أربعة أضلاع مستقيمة."),
          L("All four sides are the same length.", "وأضلاعه الأربعة متساوية في الطول."),
          L("A picture frame and a gift box can be squares.", "قد يكون إطار الصورة وعلبة الهدية على شكل مربّع."),
        ],
        big: [{ t: "square" }],
        items: [
          { e: "🟦", x: 50, y: 60, s: 16, m: "pop" },
          { label: L("4 equal sides", "٤ أضلاع متساوية"), x: 50, y: 86, on: 1 },
          { e: "🖼️", x: 22, y: 64, s: 12, m: "pop", on: 2 },
          { e: "🎁", x: 78, y: 64, s: 12, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("Triangle", "المثلث"),
        lines: [
          L("This is a triangle. It has three sides and three corners.", "هذا مثلث. له ثلاثة أضلاع وثلاث زوايا."),
          L("A slice of pizza looks like a triangle.", "تشبه شريحةُ البيتزا المثلث."),
          L("So does a tent!", "وكذلك الخيمة!"),
        ],
        big: [{ t: "triangle" }],
        items: [
          { e: "🔺", x: 50, y: 60, s: 16, m: "pop" },
          { e: "🍕", x: 22, y: 64, s: 12, m: "pop", on: 1 },
          { e: "⛺", x: 78, y: 64, s: 13, m: "pop", on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("Shapes everywhere", "الأشكال في كل مكان"),
        lines: [
          L("Circles, squares and triangles are all around us.", "الدوائر والمربّعات والمثلثات موجودة من حولنا."),
          L("Look around your room. How many shapes can you find?", "انظر حولك في غرفتك. كم شكلًا تستطيع أن تجد؟"),
          L("Great looking! Shapes are everywhere.", "أحسنت! الأشكال في كل مكان."),
        ],
        big: [{ t: "shapes", on: 2 }],
        items: [
          { e: "🟡", x: 26, y: 58, s: 14, m: "glow" },
          { e: "🟦", x: 50, y: 58, s: 14, m: "glow", d: 0.4 },
          { e: "🔺", x: 74, y: 58, s: 14, m: "glow", d: 0.8 },
          { e: "🔍", x: 82, y: 22, s: 10, m: "pop", on: 1 },
        ],
      },
    ],
    quiz: {
      q: L("Which shape has three sides?", "أيّ شكل له ثلاثة أضلاع؟"),
      options: [L("Circle", "الدائرة"), L("Triangle", "المثلث"), L("Square", "المربّع")],
      answer: 1,
    },
  },

  /* ───────────────────────────── English ───────────────────────────── */
  {
    id: "eng-phonics",
    subject: "english",
    preview: true,
    grade: g1,
    chapter: { n: 1, ...L("Phonics", "أصوات الحروف") },
    title: L("Letter sounds: A, B, C", "أصوات الحروف: A وB وC"),
    thumb: "🔤",
    scenes: [
      {
        bg: "board",
        title: L("The letter A", "حرف A"),
        lines: [
          L("This is the letter A.", "هذا هو حرف A."),
          L("A makes the sound /a/, like at the start of apple.", "يُنطق حرف A بصوت /a/ كما في بداية كلمة apple."),
          L("Apple, ant, alligator. Can you hear the /a/ sound?", "apple وant وalligator. هل تسمع صوت /a/؟"),
        ],
        big: [{ t: "Aa" }],
        items: [
          { e: "🍎", x: 28, y: 70, s: 13, m: "pop", on: 1 },
          { e: "🐜", x: 50, y: 72, s: 11, m: "pop", on: 2 },
          { e: "🐊", x: 72, y: 72, s: 13, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("The letter B", "حرف B"),
        lines: [
          L("This is the letter B.", "هذا هو حرف B."),
          L("B makes the sound /b/, like at the start of ball.", "يُنطق حرف B بصوت /b/ كما في بداية كلمة ball."),
          L("Ball, bus, banana. Say it with me: /b/, /b/, /b/!", "ball وbus وbanana. قلها معي: /b/، /b/، /b/!"),
        ],
        big: [{ t: "Bb" }],
        items: [
          { e: "⚽", x: 28, y: 70, s: 12, m: "pop", on: 1 },
          { e: "🚌", x: 50, y: 72, s: 13, m: "pop", on: 2 },
          { e: "🍌", x: 72, y: 72, s: 12, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("The letter C", "حرف C"),
        lines: [
          L("This is the letter C.", "هذا هو حرف C."),
          L("C makes the sound /k/, like at the start of cat.", "يُنطق حرف C بصوت /k/ كما في بداية كلمة cat."),
          L("Cat, car, cake. Listen for the /k/ sound!", "cat وcar وcake. استمع إلى صوت /k/!"),
        ],
        big: [{ t: "Cc" }],
        items: [
          { e: "🐱", x: 28, y: 70, s: 12, m: "pop", on: 1 },
          { e: "🚗", x: 50, y: 72, s: 13, m: "pop", on: 2 },
          { e: "🎂", x: 72, y: 72, s: 12, m: "pop", d: 0.4, on: 2 },
        ],
      },
      {
        bg: "board",
        title: L("A, B, C together", "A وB وC معًا"),
        lines: [
          L("Let's say them together: A, B, C.", "لنقلها معًا: A، B، C."),
          L("Apple starts with A, ball starts with B, and cat starts with C.", "تبدأ apple بحرف A، وتبدأ ball بحرف B، وتبدأ cat بحرف C."),
          L("Great job! You learned three letter sounds.", "أحسنت! تعلّمت أصوات ثلاثة حروف."),
        ],
        big: [{ t: "A B C" }],
        items: [
          { e: "🍎", x: 30, y: 70, s: 12, m: "glow", on: 1 },
          { e: "⚽", x: 50, y: 70, s: 12, m: "glow", d: 0.4, on: 1 },
          { e: "🐱", x: 70, y: 70, s: 12, m: "glow", d: 0.8, on: 1 },
          { e: "⭐", x: 84, y: 22, s: 10, m: "pop", on: 2 },
        ],
      },
    ],
    quiz: {
      q: L("Which word starts with the letter B?", "أيّ كلمة تبدأ بحرف B؟"),
      options: [L("ball", "ball (كرة)"), L("apple", "apple (تفاحة)"), L("cat", "cat (قطّة)")],
      answer: 0,
    },
  },
  {
    id: "eng-where",
    subject: "english",
    preview: true,
    grade: g1,
    chapter: { n: 4, ...L("Position words", "كلمات المكان") },
    title: L("Where is Kitty?", "أين كيتي؟"),
    thumb: "🐱",
    scenes: [
      {
        bg: "room",
        title: L("on", "on · فوق"),
        lines: [
          L("Meet Kitty the cat. And here is a big box.", "تعرّف إلى القطّة كيتي. وهذا صندوق كبير."),
          L("Kitty jumps up. Now the cat is on the box.", "تقفز كيتي إلى الأعلى. الآن القطّة فوق الصندوق."),
          L("On means on top of something.", "كلمة on تعني فوق الشيء."),
        ],
        items: [
          { e: "📦", x: 50, y: 72, s: 20, z: 1 },
          { e: "🐱", x: 22, y: 74, s: 14, m: "slide", z: 2, off: 1 },
          { e: "🐱", x: 50, y: 44, s: 14, m: "pop", z: 2, on: 1 },
          { label: L("on", "on · فوق"), x: 78, y: 40, on: 2 },
        ],
      },
      {
        bg: "room",
        title: L("in", "in · داخل"),
        lines: [
          L("Now Kitty climbs inside the box.", "الآن تدخل كيتي إلى داخل الصندوق."),
          L("The cat is in the box. We can only see her head!", "القطّة داخل الصندوق. لا نرى إلا رأسها!"),
          L("In means inside something.", "كلمة in تعني داخل الشيء."),
        ],
        items: [
          { e: "🐱", x: 50, y: 60, s: 11, m: "pop", z: 1 },
          { e: "📦", x: 50, y: 72, s: 20, z: 2 },
          { label: L("in", "in · داخل"), x: 78, y: 40, on: 2 },
        ],
      },
      {
        bg: "room",
        title: L("next to", "next to · بجانب"),
        lines: [
          L("Kitty jumps out and sits beside the box.", "تقفز كيتي إلى الخارج وتجلس بجانب الصندوق."),
          L("The cat is next to the box.", "القطّة بجانب الصندوق."),
          L("Next to means right beside something.", "عبارة next to تعني بجانب الشيء مباشرةً."),
        ],
        items: [
          { e: "📦", x: 40, y: 72, s: 20 },
          { e: "🐱", x: 70, y: 74, s: 14, m: "slide" },
          { label: L("next to", "next to · بجانب"), x: 72, y: 46, on: 2 },
        ],
      },
      {
        bg: "room",
        title: L("behind", "behind · خلف"),
        lines: [
          L("Now Kitty wants to play hide and seek.", "الآن تريد كيتي أن تلعب لعبة الغمّيضة."),
          L("The cat is behind the box. Can you see her ears?", "القطّة خلف الصندوق. هل ترى أذنيها؟"),
          L("On, in, next to, behind. Well done!", "on وin وnext to وbehind. أحسنت!"),
        ],
        items: [
          { e: "🐱", x: 56, y: 58, s: 14, m: "pop", z: 1 },
          { e: "📦", x: 48, y: 70, s: 20, z: 2 },
          { label: L("behind", "behind · خلف"), x: 80, y: 40, on: 1 },
          { e: "⭐", x: 84, y: 20, s: 9, m: "pop", on: 2 },
        ],
      },
    ],
    quiz: {
      q: L("At the start, where did Kitty jump?", "في البداية، أين قفزت كيتي؟"),
      options: [L("Under the box", "تحت الصندوق"), L("On the box", "فوق الصندوق"), L("Into a bag", "إلى داخل حقيبة")],
      answer: 1,
    },
  },
];

/* ───────────────────────────── Timeline ───────────────────────────── */

export type Lang = "en" | "ar";

/** One piece of the lesson's timeline: the title card, or one narrated sentence of a stage. */
export type Segment = { start: number; end: number } & ({ kind: "intro" } | { kind: "line"; scene: number; line: number });

export const INTRO_SECONDS = 4;

/** Rough narration length of a sentence, used for timing (narration can stretch it; see the player). */
function estimate(text: string, lang: Lang) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(2.4, words / (lang === "ar" ? 2.1 : 2.6) + 0.5);
}

/** Lays the lesson out in time: title card, then every sentence of every stage. */
export function buildTimeline(lesson: Lesson, lang: Lang): { segments: Segment[]; duration: number } {
  const segments: Segment[] = [];
  if (lesson.videoSrc && lesson.scenes.every((s) => s.at !== undefined)) {
    // Real video: stages start at the given times; sentences share each stage evenly.
    lesson.scenes.forEach((s, i) => {
      const end = lesson.scenes[i + 1]?.at ?? lesson.videoLength ?? s.at! + s.lines.length * 6;
      const step = (end - s.at!) / s.lines.length;
      s.lines.forEach((_, k) => segments.push({ kind: "line", scene: i, line: k, start: s.at! + k * step, end: s.at! + (k + 1) * step }));
    });
    return { segments, duration: segments.at(-1)!.end };
  }
  let t = 0;
  segments.push({ kind: "intro", start: 0, end: INTRO_SECONDS });
  t = INTRO_SECONDS;
  lesson.scenes.forEach((s, i) =>
    s.lines.forEach((ln, k) => {
      const d = estimate(ln[lang], lang);
      segments.push({ kind: "line", scene: i, line: k, start: t, end: t + d });
      t += d;
    })
  );
  return { segments, duration: t + 1 };
}

export function segmentAt(segments: Segment[], t: number) {
  let i = 0;
  segments.forEach((s, k) => {
    if (t >= s.start) i = k;
  });
  return i;
}

/** Where each stage starts on the timeline. */
export function sceneStarts(segments: Segment[], sceneCount: number) {
  return Array.from({ length: sceneCount }, (_, i) => segments.find((s) => s.kind === "line" && s.scene === i)!.start);
}

export function formatTime(sec: number) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

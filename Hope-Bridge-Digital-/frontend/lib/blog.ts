// Blog posts. Each post targets one main search phrase (keyword) and links to the products that match it.
// To add a post, copy one object below, give it a new slug, and it appears on /blog, in the sitemap and in Google's data.

export type BlogFigure = { src?: string; symbols?: [string, string][]; alt: string; caption: string };
export type BlogSection = { h2: string; paras?: string[]; list?: string[]; after?: string[]; figure?: BlogFigure };
/** Card and header artwork: a picture from the matching product (or a picture-symbol board), a soft colour and 3D emoji. */
export type BlogCover = { image?: string; alt: string; tint: string; tint2: string; emoji: string[]; symbols?: [string, string][]; fit?: "cover" | "contain"; /** Set for pictures with text near the edges: the card shows the whole picture on this colour instead of cropping it. */ fill?: string; /** Which part of the picture stays in view when the card crops it (CSS object-position), e.g. "50% 80%". */ focus?: string };
export type BlogLink = { label: string; href: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** Short title for Google results and the browser tab: 60 characters or less. The long title stays on the page. */
  seoTitle?: string;
  /** Shown in Google results: keep it under 160 characters. */
  description: string;
  keyword: string;
  keywords: string[];
  published: string;
  updated: string;
  readMinutes: number;
  tag: string;
  cover: BlogCover;
  intro: string[];
  sections: BlogSection[];
  faqs: [string, string][];
  products: BlogLink[];
  sources: BlogLink[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-aac",
    title: "What Is AAC? A Simple Guide for Parents of Autistic Children",
    seoTitle: "What Is AAC? A Parent's Guide for Autistic Children",
    description:
      "What AAC means, the main types (from picture boards to talking apps), the myth that AAC stops speech, and easy ways to start at home.",
    keyword: "what is AAC",
    keywords: ["what is AAC", "AAC for autism", "AAC for nonverbal child", "low tech AAC", "AAC modelling", "augmentative and alternative communication"],
    published: "2026-12-13",
    updated: "2026-12-13",
    readMinutes: 8,
    tag: "AAC & communication",
    cover: {
      image: "/blog/aac-communication.jpg",
      alt: "A child using an AAC communication board with a supportive adult",
      tint: "#ece6ff",
      tint2: "#cdbfff",
      emoji: ["1f4ac", "1f4f1"],
    },
    intro: [
      "AAC stands for Augmentative and Alternative Communication. It means any way of communicating that adds to speech or replaces it. Pointing to a picture, using a sign, tapping a word on a tablet: all of these are AAC.",
      "If your child is autistic and speaks few or no words, AAC gives them a way to tell you what they want, what they feel and what they think, today. This guide explains the types of AAC, answers the biggest worry parents have, and shows simple ways to start at home.",
    ],
    sections: [
      {
        h2: "What does AAC mean?",
        paras: [
          "“Augmentative” means it adds to speech. A child who says some words can use AAC to say more. “Alternative” means it is used instead of speech, for children who do not speak.",
          "Everyone uses some AAC. When you wave goodbye, nod, or write a note, you are communicating without speaking. For a nonspeaking child, AAC simply makes this richer, so they can say much more than yes or no.",
        ],
      },
      {
        h2: "Who uses AAC?",
        paras: [
          "Many autistic people use AAC. It is often estimated that around a quarter to a third of autistic people speak few or no words. Many of them understand far more than they can say.",
          "AAC is also used by children with speech delay, childhood apraxia of speech, Down syndrome, cerebral palsy and other needs, and by adults after a stroke. A child does not need to “earn” AAC or pass a test first. Any child who cannot yet say everything they want to say can benefit.",
        ],
      },
      {
        h2: "The three main types of AAC",
        figure: {
          symbols: [["apple", "apple"], ["water", "drink"], ["shoes", "shoes"], ["hand", "help"], ["toothbrush", "brush teeth"], ["jacket", "coat"], ["umbrella", "rain"], ["head", "head"]],
          alt: "A low-tech communication board with eight picture symbols",
          caption: "A simple low-tech board: the child points to a picture to say what they need.",
        },
        list: [
          "No-tech (unaided): gestures, facial expressions, body language and sign language. Nothing to carry, but other people need to understand the signs.",
          "Low-tech: picture cards, communication boards, choice boards, communication books and picture exchange systems. Cheap, quick to make, and they never run out of battery.",
          "High-tech: tablet apps and speech-generating devices that speak a word out loud when the child taps it. They can hold thousands of words and give the child a voice others can hear.",
        ],
        after: [
          "Most children use a mix. A child might use a talking app at home, a printed core word board at the swimming pool, and gestures with family. There is no single “right” system; the right one is the one your child can use, in the places they need it.",
        ],
      },
      {
        h2: "Will AAC stop my child from talking?",
        paras: [
          "This is the most common worry, and research says no. Reviews of many studies (for example Millar, Light and Schlosser, 2006, and Schlosser and Wendt, 2008) found that AAC did not stop children from developing speech. In many cases, speech improved.",
          "One reason is that AAC takes away pressure. When a child can get their message across, communication becomes something that works, not a source of frustration. Hearing a word spoken by a device every time they press it also gives them a clear, repeated model of that word.",
        ],
      },
      {
        h2: "Core words: the small words that do the most work",
        paras: [
          "Core words are short words that work in almost every situation: more, stop, go, help, want, like, not, open, finished, again, me, you. A small set of these makes up most of what we say every day.",
          "Starting with core words lets a child say a lot with a few symbols. “More” works for food, tickles, bubbles and songs. “Stop” works anywhere. Add “fringe” words (names of favourite foods, toys and people) as your child needs them.",
        ],
      },
      {
        h2: "How to start AAC at home: 6 simple steps",
        list: [
          "Pick a few motivating moments, such as snack time, bath time or a favourite game.",
          "Choose 4 to 6 core words that fit those moments, like more, stop, go, help and finished.",
          "Model: point to the symbol yourself while you say the word. “You want MORE bubbles!” Do this often, without asking your child to copy.",
          "Keep the AAC close all the time, not only during “practice”. A voice should never be put away in a drawer.",
          "Respond to every message as real communication, even if your child presses a button you did not expect.",
          "Add words slowly as your child starts using the first ones.",
        ],
      },
      {
        h2: "What is AAC modelling?",
        paras: [
          "Modelling (also called aided language input) means you use your child’s AAC system to talk to them. Children learn spoken language by hearing thousands of words before they say their first one. A child learning AAC needs to see it used the same way.",
          "You do not have to model every word. Point to one or two key words in a sentence: “Let’s GO outside.” “Uh oh, it’s FINISHED.” Keep it relaxed and fun. If your child does not respond, that is fine; they are still learning by watching.",
        ],
      },
      {
        h2: "When to talk to a speech-language therapist",
        paras: [
          "A speech-language therapist (SLP) can assess your child, help choose an AAC system and set it up with the right words. If you have concerns about your child’s communication, it is a good idea to ask for an assessment. You do not need to wait for an assessment to start modelling simple core words at home, though.",
        ],
      },
    ],
    faqs: [
      ["What does AAC stand for?", "AAC stands for Augmentative and Alternative Communication. It covers every way of communicating besides speech, from gestures and picture cards to talking apps."],
      ["Does AAC stop children from learning to speak?", "No. Research reviews have found that AAC does not stop speech from developing, and for many children speech improves after they start using AAC."],
      ["What age can a child start AAC?", "There is no minimum age. Toddlers can start with simple picture choices and core words, and adults can start at any time too."],
      ["What is a low-tech AAC example?", "A printed core word board, a choice board with two or three pictures, a picture schedule, or a communication book are all low-tech AAC."],
      ["Is AAC only for nonverbal children?", "No. Children who speak some words also use AAC to say more, to be understood when their speech is unclear, or when they are tired or upset."],
    ],
    products: [
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
      { label: "Printables for home and school", href: "/shop" },
    ],
    sources: [
      { label: "ASHA: Augmentative and Alternative Communication", href: "https://www.asha.org/public/speech/disorders/aac/" },
      { label: "CDC: Data and statistics on autism", href: "https://www.cdc.gov/autism/data-research/index.html" },
    ],
  },
  {
    slug: "how-to-use-a-token-board",
    title: "How to Use a Token Board with an Autistic Child: A Step-by-Step Guide",
    seoTitle: "How to Use a Token Board with an Autistic Child",
    description:
      "A step-by-step guide to using a token board with an autistic child: choosing rewards, avoiding common mistakes and fading support.",
    keyword: "token board for autistic child",
    keywords: ["token board for autistic child", "how to use a token board", "token economy autism", "token board at home", "first then board autism"],
    published: "2026-12-02",
    updated: "2026-12-02",
    readMinutes: 7,
    tag: "Routines & behaviour",
    cover: {
      image: "/blog/token-economy.avif",
      alt: "Illustration of a token reward system showing progress, tokens, and a child who may need a different kind of support",
      tint: "#fdf0b8",
      tint2: "#f8dc72",
      emoji: ["2b50", "1f41d"],
    },
    intro: [
      "A token board is a simple visual chart. A child earns a token (a star, sticker or picture) for each small step of a task, and when the board is full they get something they chose earlier. It turns “do this boring thing” into “I can see exactly how much is left, and what comes after”.",
      "Token boards are used in many homes, classrooms and therapy rooms, including with autistic children who find it easier to understand what they can see than what they hear. This guide shows how to set one up, what to avoid, and how to stop using it when it is no longer needed.",
    ],
    sections: [
      {
        h2: "What is a token economy?",
        paras: [
          "A token economy is the system behind the board. Tokens stand for progress. Collecting them leads to a reward, often called the “backup reinforcer”. Adults use the same idea all the time: loyalty cards, step counters and to-do lists that we tick off.",
          "For a child, the board answers two questions that can cause a lot of stress: “How long do I have to do this?” and “What happens next?”.",
        ],
      },
      {
        h2: "What you need",
        figure: {
          src: "/shop/tokens-nectar-to-honey/m3.jpg",
          alt: "Token boards, honey-cell tokens, reward cards and certificates from the Nectar to Honey kit",
          caption: "A complete kit: boards with 3, 5 and 10 spaces, tokens, reward cards and certificates.",
        },
        list: [
          "A board with a small number of spaces (start with 3 to 5).",
          "Tokens that are easy to move, such as laminated pictures with Velcro or stickers.",
          "A “working for” space at the top, showing a picture of the reward.",
          "A short list of rewards your child really likes (a song, 5 minutes of a game, bubbles, a favourite snack).",
        ],
      },
      {
        h2: "How to use a token board: 7 steps",
        list: [
          "Choose one clear goal, such as “sit for the story”, “finish 5 sums” or “brush teeth”.",
          "Let your child pick the reward first, and put its picture in the “working for” space.",
          "Start small: 3 tokens so your child can win quickly the first few times.",
          "Give each token straight away, with a short, warm comment: “Great sitting! One more star.”",
          "Count together: “1, 2, 3 stars! Two more to go.”",
          "When the board is full, give the reward at once. Keep your promise every time.",
          "Clear the board and start again. Slowly add tokens or make steps longer as your child succeeds.",
        ],
      },
      {
        h2: "Common mistakes to avoid",
        list: [
          "Taking tokens away as a punishment. A token earned should stay earned, or the board stops feeling safe.",
          "Too many tokens too soon. If the goal feels far away, the board stops working.",
          "A reward your child does not want. Let them choose, and change it often.",
          "Using the board for everything. Keep it for the tasks that are hard right now.",
          "Forgetting praise. The board helps, but your encouragement matters most.",
        ],
      },
      {
        h2: "Token board or first–then board?",
        paras: [
          "A first–then board has only two spaces: “first” (the task) and “then” (the fun thing). It is great for younger children or for a single short task. A token board is better when a task has several steps or takes longer. Many families start with first–then and move to a token board later.",
        ],
      },
      {
        h2: "A balanced view",
        paras: [
          "Some autistic adults have spoken about feeling pushed to behave in ways that were not comfortable for them as children. That is worth listening to. Use token boards to support skills that help your child (like finishing homework or brushing teeth), not to stop harmless things like stimming, and never to push through distress. If your child is upset, pause the task and help them feel safe first.",
        ],
      },
      {
        h2: "How to fade out the token board",
        paras: [
          "The goal is for your child to manage the task without the board. When they succeed most of the time, add more tokens per reward, then use the board only for parts of the day, and finally replace it with a quick “well done” and a high five. If things get harder again (a new school, illness), it is fine to bring the board back.",
        ],
      },
    ],
    faqs: [
      ["What age is a token board for?", "Token boards are often used from around age 3, and older children and teens can use them with more tokens and bigger goals."],
      ["How many tokens should a token board have?", "Start with 3 to 5 tokens so your child can succeed quickly, then add more as they get used to it."],
      ["Should I take away tokens for bad behaviour?", "It is best not to. Taking earned tokens away can make the board feel unfair and upsetting. Handle problems separately."],
      ["Do token boards work for autistic children?", "Many families and teachers find them helpful because they make time and progress visible. Every child is different, so watch how your child responds."],
      ["What is the difference between a token board and a reward chart?", "They are similar. A token board usually focuses on one short task at a time, while a reward chart often tracks behaviour across days."],
    ],
    products: [
      { label: "Token economy kits: honeycomb, garden, space, airplane and train themes", href: "/shop" },
      { label: "Nectar to Honey token economy kit", href: "/shop/tokens-nectar-to-honey-a4" },
    ],
    sources: [
      { label: "ASHA: Autism spectrum disorder", href: "https://www.asha.org/public/speech/disorders/autism/" },
    ],
  },
  {
    slug: "odd-one-out-for-kids",
    title: "Odd One Out Activities for Autistic Children: Flexible Puzzles for Home",
    seoTitle: "Odd One Out Activities for Autistic Children",
    description:
      "Use odd one out puzzles in a flexible, low-pressure way at home, with examples by age and tips for different communication styles.",
    keyword: "odd one out activities",
    keywords: ["odd one out activities", "odd one out puzzles for kids", "learning activities for autistic children", "autism friendly activities at home", "visual learning activities", "categorization activities for kids"],
    published: "2026-11-24",
    updated: "2026-11-24",
    readMinutes: 6,
    tag: "Learning activities",
    cover: {
      image: "/blog/learning-activities.webp",
      alt: "Illustration of children enjoying learning activities at home",
      fit: "contain",
      tint: "#ffe6ea",
      tint2: "#ffc2cc",
      emoji: ["1f9e9", "1f50d"],
    },
    intro: [
      "“Which one is different?” It sounds simple, but an odd one out puzzle asks a child to look closely, compare, find a rule and explain it. That is a lot of thinking packed into one small, fun question.",
      "This guide explains the skills these puzzles build, shows how they get harder from age 3 to 7 and beyond, and gives tips for using them at home, in class or in speech therapy.",
    ],
    sections: [
      {
        h2: "What skills do odd one out puzzles build?",
        list: [
          "Visual attention: looking carefully at every picture before choosing.",
          "Visual discrimination: noticing small differences in colour, shape and size.",
          "Categories: understanding that apples and bananas are “fruit” and a car is not.",
          "Vocabulary: naming the pictures, the colours and the group.",
          "Reasoning and explaining: saying why, in a full sentence. This is where much of the language learning happens.",
        ],
      },
      {
        h2: "Odd one out by age",
        figure: {
          src: "/shop/odd-one-out-level-1-printable-a4/m1.jpg",
          alt: "Odd One Out Level 1 printable pages: how to play and a colours page",
          caption: "Level 1 starts with colours: name each colour, then find the one that is different.",
        },
        list: [
          "Age 3+: colours. Two red apples and one yellow apple.",
          "Age 3–4: shapes and sizes. Three circles and a square; three small fish and one big fish.",
          "Age 4–5: groups. Three animals and a cup.",
          "Age 5–6: clever clues. Which one lives in the sea? Which one is hot?",
          "Age 5–7: counting. Which card has a different number of dots?",
          "Age 7+ and adults: hidden rules, such as sounds, rhymes, odd and even numbers, or symmetry.",
        ],
        after: [
          "Every child is different, so use ages as a guide only. Move up when the current level feels easy, and go back a level if a child gets frustrated.",
        ],
      },
      {
        h2: "Always ask “why?”",
        paras: [
          "Finding the odd one is half the puzzle. Explaining it is the other half. Help your child use a simple sentence frame: “The ___ is different. The others are ___.” For example: “The cup is different. The others are animals.”",
          "Accept any answer that has a good reason. If a child says the banana is different “because it is long”, that is clever thinking, even if the book’s answer was about colour.",
        ],
      },
      {
        h2: "Tips for autistic children and children with language needs",
        list: [
          "Start with only three pictures and one clear difference.",
          "Let the child point or circle if speaking is hard; add the words for them.",
          "Use real objects first: three spoons and a sock on the table.",
          "Use the child’s interests, such as trains, animals or favourite characters.",
          "Keep sessions short and stop while it is still fun.",
        ],
      },
      {
        h2: "Make your own odd one out at home",
        paras: [
          "Put three things that match and one that does not on a tray: three toy cars and a teddy, three blue blocks and a red one. Let your child find it, then swap roles so they make one for you. Making a puzzle is even harder than solving one, and children love catching adults out.",
        ],
      },
    ],
    faqs: [
      ["What age can children do odd one out puzzles?", "Many children can start simple colour puzzles from around age 3. Harder puzzles with hidden rules suit ages 7 and up, and adults."],
      ["What skills does odd one out develop?", "Visual attention, noticing differences, sorting into categories, vocabulary and explaining reasons."],
      ["Are odd one out puzzles good for autistic children?", "They can be: they are visual, predictable and easy to adapt. Start simple, use the child’s interests and accept pointing as an answer."],
      ["How do I make odd one out puzzles harder?", "Add more pictures, make the difference smaller, or use rules children cannot see directly, such as first sounds, rhymes or odd and even numbers."],
    ],
    products: [
      { label: "Odd One Out e-books and printables, Levels 1–6", href: "/shop" },
      { label: "Odd One Out Level 1: Colours e-book", href: "/shop/odd-one-out-level-1-ebook" },
    ],
    sources: [],
  },
  {
    slug: "how-to-help-a-toddler-talk",
    title: "How to Support an Autistic Toddler’s Communication Through Play",
    seoTitle: "Autistic Toddler Communication: Play-Based Ideas",
    description: "Simple, low-pressure communication ideas for autistic toddlers, including play, daily routines, gestures, AAC and when to seek a speech-language evaluation.",
    keyword: "autism communication activities at home",
    keywords: ["autism communication activities at home", "communication activities for autistic toddlers", "autism speech and language support", "AAC for toddlers", "speech-language evaluation autism"],
    published: "2026-11-25", updated: "2026-11-25", readMinutes: 9, tag: "Speech & language",
    cover: { image: "/blog/speech-and-learning.webp", alt: "Illustration of an adult supporting a young child with speech and learning", fit: "contain", tint: "#e5f6ed", tint2: "#b8e4d0", emoji: ["1f4da", "1f9e9"] },
    intro: [
      "If your toddler uses fewer words than you expected, it is natural to wonder what to do next. Everyday routines offer many low-pressure chances to connect, listen and communicate. These ideas support interaction; they do not diagnose or treat a speech or language disorder.",
      "The most useful starting point is your child’s communication as a whole: sounds, gestures, pointing, signs, pictures, understanding and spoken words. You do not need to turn the day into lessons. Follow your child’s attention, say a little more about what they are already doing, and leave room for them to take a turn."
    ],
    sections: [
      { h2: "Start with connection, not a quiz", paras: ["Get near your child, follow their gaze or play, and comment on what has their attention. If they roll a car, you might say, ‘Car goes!’ and roll it back. A warm pause gives them time to look, gesture, vocalize or say something. Respond to that attempt as a meaningful turn.", "Try reducing repeated questions such as ‘What’s that?’ or ‘Say ball.’ Questions have a place, but a conversation grows when adults also notice, comment and wait. A child does not need to repeat your word for the interaction to count."] },
      { h2: "Five everyday ways to encourage communication", list: ["Talk during routines: ‘Socks on’, ‘Water in’, ‘All done bath’. Short, relevant phrases are easier to connect with the moment.", "Offer two real choices: hold up the options and name them. Accept a reach, look, point, sign or word as an answer.", "Use shared books: follow the child’s interest, label a picture, make a sound effect, and pause instead of reading every line.", "Make play turn-based: take turns with bubbles, blocks or a ball. Pause expectantly, then respond to any signal for ‘again’.", "Add one small step to what your child communicates. If they say ‘truck’, you can say ‘big truck’ without demanding an imitation."] },
      { h2: "Gestures, home languages and AAC all count", paras: ["Communication includes far more than spoken words. Pointing, showing, signing, eye gaze, pictures and a speech-generating device can all help a child share meaning. Respond to these attempts while continuing to speak naturally.", "If your family uses more than one language, speak with your child in the languages you know best. Multilingual exposure does not cause a language disorder. Share your family’s languages with a speech-language pathologist when you seek an evaluation."] },
      { h2: "When to seek an evaluation", paras: ["Milestone checklists describe skills many children show by certain ages; they are not a pass-or-fail test. If your child has lost a skill, does not seem to hear reliably, or you are concerned about communication, contact your child’s doctor and ask about hearing and speech-language evaluation. You can seek help without waiting for a child to ‘catch up’.", "In the United States, families can ask about early intervention for children under three. Services and referral routes vary by location, so a pediatrician, local health service or speech-language professional can explain options where you live."] },
      { h2: "A simple 10-minute routine", list: ["Choose a familiar activity your child already likes.", "Put away a few distractions and sit where you can see each other comfortably.", "Follow their lead; make short comments about the play.", "Pause after an enjoyable moment so your child has a chance to take a turn.", "Accept any communication and answer it. Stop when your child is ready to move on."] },
    ],
    faqs: [["How can I encourage my toddler to talk at home?", "Follow your toddler’s interests, use short comments during routines, share books and play turn-taking games. Respond to gestures and sounds without requiring repetition."], ["Should I correct my toddler’s words?", "Model the word naturally in your reply. If your child says ‘wawa’, you can say ‘More water?’ without making them repeat it."], ["Does speaking two languages cause speech delay?", "No. Using more than one language does not cause a language disorder. Tell the evaluator which languages your child hears and uses."], ["When should I ask about a speech evaluation?", "Whenever you are concerned, or if your child loses a skill. Your doctor can discuss hearing, developmental screening and referral options."]],
    products: [{ label: "Play-based learning activities", href: "/shop" }],
    sources: [{ label: "CDC: Developmental milestones and acting early", href: "https://www.cdc.gov/act-early/milestones/" }, { label: "HealthyChildren.org: Language delays in toddlers", href: "https://www.healthychildren.org/English/ages-stages/toddler/Pages/language-delay.aspx" }, { label: "ASHA: AAC in early intervention", href: "https://www.asha.org/practice/early-intervention-provider-support/augmentative-and-alternative-communication-in-early-intervention/" }],
  },
  {
    slug: "visual-schedule-for-autism",
    title: "Visual Schedules for Autistic Children: Make Routines Easier to Understand",
    seoTitle: "Visual Schedules for Autism: A Simple Guide",
    description: "Learn how to create and use a simple visual schedule at home or school, support transitions, and adapt pictures or words to the child.",
    keyword: "visual schedule for autism",
    keywords: ["visual schedule autism", "autism routine chart", "visual supports for transitions", "first then board", "visual schedule at home"],
    published: "2026-11-26", updated: "2026-11-26", readMinutes: 8, tag: "Routines & visual supports",
    cover: { image: "/blog/routine-and-coping.webp", alt: "Illustration of calming strategies, validating feelings and establishing predictable routines for children", fit: "contain", tint: "#e8efff", tint2: "#c6d5ff", emoji: ["1f4c5", "1f449"] },
    intro: ["A visual schedule shows what is happening now and what comes next. It may use objects, photographs, drawings, symbols or written words. For some autistic children, seeing a sequence makes routines easier to follow and reduces the need to remember spoken instructions.", "A schedule is a support, not a rulebook. Build it around the child’s communication, preferences and actual day. If it causes stress or stops being useful, adjust it together."],
    sections: [
      { h2: "What a visual schedule can help with", paras: ["A visual can make steps visible: get dressed, eat breakfast, put shoes on, leave home. It can also prepare a child for a change, show how long an activity lasts, or give a clear way to mark a finished step. ASHA describes visual supports as cues that can support sequences, attention and transitions.", "Children differ in what they understand. Some prefer photographs of their own belongings; others use line drawings, symbols, written lists or objects. Choose the form the child can recognize and access."] },
      { h2: "Build a first schedule in five steps", list: ["Choose one routine that often feels unclear, not the whole day.", "Break it into a few observable steps: ‘toilet’, ‘wash hands’, ‘snack’.", "Use pictures, photos, objects or words your child understands.", "Place the steps in order at the child’s eye level and show how to mark each one finished.", "Walk through it together, using short language and pointing to the current step."] },
      { h2: "Use it during transitions", paras: ["Give a calm preview: ‘Two more turns, then shoes.’ Point to the schedule as the current activity ends and the next one begins. A timer may help some children, while others find its sound or countdown stressful; try it only if it suits your child.", "When plans change, show the change clearly. Move or cover the old picture, add the new one, and say what is different. A small ‘change’ card can help, but it should not be used to dismiss a child’s distress."] },
      { h2: "Make it flexible and respectful", list: ["Include enjoyable activities, breaks and the child’s own choices.", "Let the child move, point to or remove pictures where possible.", "Keep the schedule short enough to scan. Add detail only when it helps.", "Do not use it to force a child through pain, overload or a sensory trigger.", "Ask the child and their support team what is working; adapt as needs change."] },
      { h2: "Example: getting ready to leave", paras: ["A simple sequence might show: finish play → toilet → shoes → choose a toy for the car → leave. If leaving is hard, try showing the destination and what will happen after arrival, then give enough time for each step. Keep the words consistent across caregivers where practical.", "If the child communicates ‘no’, ‘wait’ or ‘help’, honor that message and look for the reason. The schedule should make information clearer, not remove the child’s ability to refuse or ask for support."] },
    ],
    faqs: [["What should a visual schedule include?", "Start with the few steps in one routine that the child needs help anticipating. Use images or words the child understands."], ["Do visual schedules work for every autistic child?", "No single support works for everyone. Try a format the child can understand, notice whether it helps, and change it if it does not."], ["What is the difference between a visual schedule and a first then board?", "A schedule can show several steps over time. A first then board shows one immediate sequence: first one activity, then another."], ["How do I prepare a child for a change?", "Show the change visually, explain it simply, and allow time and support to respond. Do not assume the child is being difficult if a change is upsetting."]],
    products: [{ label: "Visual learning resources", href: "/shop" }],
    sources: [{ label: "ASHA: Autism, activity schedules and visual supports", href: "https://www.asha.org/practice-portal/clinical-topics/autism/" }, { label: "Autism Speaks: Visual supports guide", href: "https://www.autismspeaks.org/tool-kit/atnair-p-visual-supports-and-autism" }],
  },
  {
    slug: "sensory-friendly-activities-for-kids",
    title: "Sensory-Friendly Activities for Autistic Children: Follow Their Lead",
    seoTitle: "Sensory Activities for Autistic Children at Home",
    description: "Adaptable sensory play ideas for autistic children, with practical ways to respect preferences, make activities accessible and recognize when to pause.",
    keyword: "sensory activities for autistic children",
    keywords: ["sensory activities for autistic children", "sensory play autism at home", "indoor sensory activities autism", "sensory friendly play ideas", "autistic child sensory preferences"],
    published: "2026-11-21", updated: "2026-11-21", readMinutes: 7, tag: "Play & sensory needs",
    cover: { image: "/blog/play-and-sensory.webp", alt: "Children exploring a variety of playful sensory materials", fit: "contain", tint: "#fff0df", tint2: "#ffd5aa", emoji: ["1f9e9", "1f308"] },
    intro: ["Sensory play is simply play that involves the senses: seeing, hearing, touching, moving, tasting or smelling. Children have different sensory preferences. A fun activity for one child may feel uncomfortable to another, so offer choices and watch the child’s cues.", "You do not need a special kit or a therapeutic claim to make play meaningful. Everyday materials and shared attention are enough. These ideas are play suggestions, not treatment for sensory or developmental conditions."],
    sections: [
      { h2: "Start with the child’s comfort", paras: ["Notice what your child seeks out and what they avoid. Loud sounds, sticky textures, bright light, movement or unexpected touch can be uncomfortable. Give the child a way to watch first, use a tool instead of their hands, or leave the activity.", "Keep materials safe for the child’s age and supervision needs. Avoid small objects around children who mouth items, and check ingredients for allergies. Never require a child to touch or taste a material to ‘get used to it’."] },
      { h2: "Six low-prep ideas to try", list: ["Water transfer: move water between large cups with a scoop, or skip water and use dry blocks if wet play is unwelcome.", "Kitchen-helper play: sort large safe utensils by size or make a pretend café with familiar toys.", "Movement path: place cushions on the floor for stepping around, with a clear path and no forced jumping.", "Sound discovery: tap safe household objects softly and let the child choose whether to continue.", "Texture choice: offer two materials in separate trays with spoons or brushes for children who prefer not to touch them.", "Light and shadow: explore a flashlight on a wall in a dim room, keeping the beam away from eyes."] },
      { h2: "Make the activity easier to join", paras: ["Show what will happen before starting. Offer a clear beginning and end, keep the space uncluttered, and let the child choose a role: do it, watch, hand you materials or stop. If communication is hard, make ‘more’, ‘finished’ and ‘help’ available in the child’s usual communication system.", "Some children regulate through repetitive movement or sensory play. Do not interrupt harmless ways of moving simply because they look unusual. Focus on comfort and safety, and seek individualized guidance if a sensory need is limiting daily life or causing distress."] },
      { h2: "How to tell whether to continue", list: ["The child approaches, stays engaged or asks for another turn: continue at their pace.", "The child turns away, freezes, covers ears, pushes materials away or tries to leave: pause and reduce the demand.", "The child becomes distressed: stop, give space and help them return to a comfortable activity.", "Do not interpret a child’s quietness as agreement. Offer a clear way to decline."] },
      { h2: "Keep play playful", paras: ["A successful activity is one the child can enjoy or explore on their own terms. It does not need to produce a particular behavior, tolerate a disliked texture or look like another child’s play. Follow the child’s interests, and finish while it still feels safe."] },
    ],
    faqs: [["What are good sensory activities at home?", "Try child-led water or dry transfer play, sorting, gentle movement, texture choices or shadow play, adjusting each one to the child’s preferences and safety needs."], ["How can I calm an overstimulated child?", "Reduce noise and demands, offer a familiar quiet place and allow the child to use their preferred safe regulation strategies. Ask their care team for individualized guidance if needed."], ["Should I make my child touch messy play materials?", "No. Offer tools or a chance to watch, and let the child decline. Participation should not require tolerating an uncomfortable sensation."], ["Are sensory activities therapy?", "Play can be enjoyable and offer experiences, but an online activity list is not occupational therapy or an individualized treatment plan."]],
    products: [{ label: "Hands-on learning activities", href: "/shop" }],
    sources: [{ label: "ASHA: Autism and sensory challenges", href: "https://www.asha.org/practice-portal/clinical-topics/autism/" }],
  },
  {
    slug: "autism-bedtime-routine",
    title: "A Calmer Bedtime Routine for an Autistic Child: A Practical Guide",
    seoTitle: "Autism Bedtime Routine: A Calmer Night Guide",
    description: "Build a predictable bedtime routine around your child’s sensory needs, track sleep patterns and know when sleep concerns need medical advice.",
    keyword: "autism bedtime routine",
    keywords: ["autism sleep tips", "bedtime routine autistic child", "visual bedtime schedule", "autism sleep problems children", "sensory friendly bedtime"],
    published: "2026-12-10", updated: "2026-12-10", readMinutes: 8, tag: "Sleep & routines",
    cover: { image: "/blog/sleep-and-routine.jpg", alt: "Illustration of a calm, device-free bedroom and healthy sleep routine", fit: "contain", tint: "#e9eaff", tint2: "#c9ccff", emoji: ["1f319", "1f4a4"] },
    intro: ["Bedtime can be difficult when a child is uncomfortable, alert, anxious about what comes next or sensitive to sounds, light or clothing. A predictable routine may help make the evening easier to understand, but it cannot solve every sleep problem.", "Start by looking for patterns and making one manageable change. If sleep difficulties persist or affect the child’s health and daytime life, talk with their doctor rather than relying on a blog for diagnosis or treatment."],
    sections: [
      { h2: "Look for what may be getting in the way", paras: ["For a week, note bedtime, how long settling takes, night waking, wake time, naps, evening activities and anything that seems uncomfortable. Look for patterns rather than blaming the child. Pain, breathing problems, medication effects, anxiety, room temperature and sensory preferences may all matter.", "Mention snoring, gasping, unusual movements, persistent night waking or significant daytime tiredness to a healthcare professional. A sleep concern can have a medical cause that needs assessment."] },
      { h2: "Make the routine predictable and personal", list: ["Choose a short sequence that fits your family, such as toilet, pajamas, brush teeth, story, lights out.", "Use the same order most nights. A picture or written schedule can show each step and what ‘finished’ looks like.", "Notice which activities calm your child and which make them more alert; move lively play earlier if it affects settling.", "Check comfort: pajamas, bedding, room temperature, light and household sounds.", "Keep the approach consistent across caregivers where you can, while allowing needed flexibility."] },
      { h2: "Use a visual bedtime schedule", paras: ["Put the schedule where the routine happens and show one step at a time. The child can move a picture, check off a word or turn an object over when finished. For a child who does not understand pictures, use real objects or another cue they recognize.", "A visual schedule gives information; it should not be used to force a child through distress. If the child is asking for help, more time or a change, respond to that communication."] },
      { h2: "Try one change at a time", paras: ["If the room is bright, try a darker sleep space. If a particular clothing texture bothers your child, offer comfortable alternatives. If the routine is long and unpredictable, simplify it and keep the order stable. Give a reasonable period to see whether the change helps, while continuing to record what happens.", "Do not start supplements or sleep medicines based on online advice. Discuss persistent sleep problems and treatment options with your child’s clinician, who can consider age, health, medicines and the family’s situation."] },
      { h2: "Example: a simple 25-minute wind-down", list: ["5 minutes: toilet and pajamas.", "5 minutes: brush teeth and prepare the room.", "10 minutes: a quiet book or familiar calming activity.", "5 minutes: goodnight routine, then the child’s agreed sleep cue.", "Adjust the timing and steps to your child; the example is a starting point, not a prescription."] },
    ],
    faqs: [["Do visual schedules help with bedtime?", "Some children find it helpful to see the same bedtime steps in order. Use a format the child understands and adapt if it adds stress."], ["What should I do if my autistic child cannot fall asleep?", "Track the pattern, review comfort and routine, and discuss ongoing problems with the child’s doctor, especially if sleep affects daytime functioning."], ["Should I give melatonin to my child?", "Talk with your child’s healthcare professional before using melatonin or any sleep medicine. A clinician can assess possible causes and discuss benefits and risks."], ["How long should a bedtime routine be?", "Keep it simple enough to repeat consistently. The right length varies by child and family; calm, predictable steps matter more than a universal number."]],
    products: [{ label: "Visual routine resources", href: "/shop" }],
    sources: [{ label: "Autism Speaks: Strategies to improve sleep in children with autism", href: "https://www.autismspeaks.org/tool-kit/strategies-improve-sleep-children-autism" }, { label: "ASHA: Autism and sleep considerations", href: "https://www.asha.org/practice-portal/clinical-topics/autism/" }],
  },
  {
    slug: "picky-eating-autistic-child",
    title: "Picky Eating and Autism: Low-Pressure Ways to Support Mealtimes",
    seoTitle: "Picky Eating and Autism: Low-Pressure Mealtimes",
    description: "Understand how sensory preferences can affect eating, make meals more predictable and know when selective eating deserves professional support.",
    keyword: "picky eating autism",
    keywords: ["autism picky eating", "sensory food aversion child", "autistic child limited foods", "low pressure feeding tips", "food selectivity autism"],
    published: "2026-12-04", updated: "2026-12-04", readMinutes: 8, tag: "Eating & sensory needs",
    cover: { image: "/blog/picky-eating.avif", alt: "Illustration related to child eating and mealtime routines", fit: "contain", tint: "#fff2e2", tint2: "#ffd4ad", emoji: ["1f34e", "1f957"] },
    intro: ["A child’s food preferences can reflect taste, smell, texture, temperature, predictability, motor skills or medical discomfort. For some autistic children, small changes in a familiar food can feel significant. Pressure and shame rarely make a meal feel safer.", "This guide offers low-pressure ideas, not a feeding treatment plan. If your child eats a very limited range or you are worried about growth, nutrition, choking, pain or distress, involve their pediatrician and ask about a qualified feeding team."],
    sections: [
      { h2: "First, understand what the child is communicating", paras: ["Refusing a food is information. The child may dislike its texture, feel full, be worried by a new item, have pain or need a different way to eat it. Notice what happens before, during and after meals. Record patterns without turning every bite into a test.", "A predictable meal setting can help: familiar seating, reasonable noise and a food the child already accepts. Keep the child’s communication available so they can say ‘no’, ‘finished’, ‘different’ or ‘help’."] },
      { h2: "Try low-pressure food exploration", list: ["Serve a familiar food alongside a new one, without requiring a taste.", "Let the child explore through looking, serving, smelling or touching only if they choose.", "Keep new foods separate if mixed textures are difficult.", "Offer small portions so the plate does not feel overwhelming; more can be available.", "Model eating together without watching, bargaining or demanding a ‘one bite’ rule.", "Repeat opportunities calmly. Acceptance may take many exposures, and a child may still decline."] },
      { h2: "Keep meals supportive and safe", paras: ["Avoid using hunger, punishment or loss of preferred foods to force eating. Do not hide ingredients in a way that could undermine trust or create a safety issue, especially when allergies or medical diets are involved. Ask the child’s clinician how to handle nutrition concerns.", "If a child has difficulty chewing or swallowing, coughs or chokes during meals, has pain, loses weight, or their accepted foods are shrinking, seek professional advice promptly. A pediatrician can assess growth and refer to appropriate feeding, speech-language, occupational therapy or dietetic support as available."] },
      { h2: "A gentle food-learning ladder", paras: ["If a clinician agrees this approach fits your child, think of progress as many small choices: tolerate a food on the table, look at it, help wash it, serve it, smell it, touch it, taste it, then eat it. A child can stop at any step. The aim is safe curiosity and trust, not getting to the final step in one sitting.", "Some children need an individualized plan, particularly when medical, swallowing or nutritional risks are present. Do not use an exposure ladder instead of professional assessment in those situations."] },
      { h2: "When to ask for help", paras: ["Contact your child’s doctor if you have concerns about growth, energy, hydration, nutritional variety, pain, constipation, gagging, choking or intense distress at meals. Bring a short list of accepted foods and a few notes about routines and symptoms. That gives the team a practical picture of what is happening."] },
    ],
    faqs: [["Is picky eating common in autistic children?", "Food selectivity and sensory preferences can affect some autistic children, but each child’s needs are different. Significant restrictions deserve individualized attention."], ["Should I make my child try one bite?", "Avoid pressure-based rules. Offer foods calmly and let the child communicate whether they are ready. Seek feeding guidance if nutrition or safety is a concern."], ["How many times should a child try a new food?", "There is no guaranteed number. Repeated, low-pressure exposure may help some children become familiar with a food, but never force tasting."], ["When is picky eating a medical concern?", "Ask a clinician about growth concerns, a shrinking food range, pain, dehydration, choking or swallowing difficulty, low energy or significant mealtime distress."]],
    products: [{ label: "Visual learning resources for everyday routines", href: "/shop" }],
    sources: [{ label: "HealthyChildren.org: Helping a picky eater try more foods", href: "https://www.healthychildren.org/English/tips-tools/ask-the-pediatrician/Pages/How-Do-I-Help-My-Picky-Eater-Try-More-Foods.aspx" }, { label: "ASHA: Autism, sensory and feeding challenges", href: "https://www.asha.org/practice-portal/clinical-topics/autism/" }],
  },
  {
    slug: "aba-therapy-for-autism",
    title: "ABA Therapy for Autism: Services, Goals, Benefits and Questions to Ask",
    seoTitle: "ABA Therapy for Autism: Goals and Questions to Ask",
    description: "A balanced parent guide to ABA therapy for autism: what services may involve, how goals are chosen, concerns to discuss and questions to ask a provider.",
    keyword: "ABA therapy for autism",
    keywords: ["ABA therapy for autism", "autism ABA services", "ABA therapy goals", "questions to ask ABA provider", "alternatives to ABA therapy"],
    published: "2026-12-06", updated: "2026-12-06", readMinutes: 7, tag: "Autism services & support",
    cover: { image: "/blog/autism-services-support.webp", alt: "A young child playing with a stacking toy alongside a supportive adult", fit: "contain", tint: "#e5f6ed", tint2: "#b8e4d0", emoji: ["1f3af", "1f4ac"] },
    intro: [
      "Families searching for ABA therapy for autism often want practical answers: What happens in sessions? What skills will be taught? How can we tell whether a program respects our child? Applied behavior analysis (ABA) is a broad approach that studies how behavior relates to a person’s environment and uses that understanding to teach or support skills.",
      "ABA is not one identical program, and no single service is right for every autistic person. This guide explains common approaches and offers questions that help families evaluate whether a particular provider’s goals, methods and communication fit the person receiving support."
    ],
    sections: [
      { h2: "What ABA therapy is", paras: ["In autism services, ABA-based approaches may use observation, practice, feedback and progress tracking to teach skills or address situations that make daily life difficult. Programs vary by provider, setting, goals and intensity. Examples include structured teaching such as discrete trial training and learning through play or everyday activities, such as pivotal response training.", "ABA is not a cure for autism. The goal of a well-chosen support should be to improve access, communication, safety, autonomy or quality of life for the individual—not to make them appear non-autistic."] },
      { h2: "What ABA services may include", list: ["An assessment that looks at the person’s strengths, communication, daily routines and support needs.", "An individualized plan with observable goals chosen with the autistic person and family or support team.", "Teaching or practice in a clinic, home, school or community setting, depending on the program.", "Caregiver coaching and collaboration with speech-language, occupational therapy, education or medical professionals when useful.", "Regular review of progress and a plan to change or stop goals that are not helping."] },
      { h2: "Why families and autistic people can have different views", paras: ["Some families report that behavioral services helped their child learn a useful communication, self-care, play or safety skill. Autistic self-advocates and other people have also described harm, particularly when programs prioritize compliance, suppress harmless stimming, ignore distress, or teach masking instead of supporting autonomy. The field has a debated history, and experiences with current services vary.", "These perspectives deserve to be considered together. A service label alone does not tell you whether a specific program is safe or helpful; look closely at its actual goals, methods, how the person responds, and whether the provider changes course when needed."] },
      { h2: "Questions to ask an ABA provider", list: ["Which goals will matter in this person’s everyday life, and how will they help?", "How will you include the person’s preferences, communication method and ability to say ‘no’ or ‘stop’?", "What do you do if the person shows distress or withdraws assent?", "Do you target eye contact, stillness, compliance or harmless self-regulation? Why?", "How do you track comfort and quality of life, not only task completion?", "How will you collaborate with the person’s speech-language therapist, school or other supports?", "What are the provider’s qualifications, supervision arrangements and complaint process?"] },
      { h2: "Signs a program may need a closer look", paras: ["Pause and ask for clarification if a provider cannot explain why a goal matters, treats distress as simple noncompliance, discourages the child from communicating refusal, or insists on a fixed number of hours without explaining the individual rationale. Ask how privacy, assent, physical prompting and safety are handled. If you are unsure, seek another qualified opinion or discuss other supports with the person’s care team.", "Other supports can include speech-language therapy, AAC, occupational therapy, educational accommodations, psychological support or practical family coaching. These approaches can be combined or used separately according to the person’s needs."] },
      { h2: "A family decision checklist", list: ["The person’s own communication and preferences are taken seriously.", "Goals address useful skills, barriers, safety or self-advocacy—not harmless autistic traits.", "The provider explains methods in plain language and welcomes questions.", "The plan is reviewed with the person and family, and can change when it is not helping.", "The team coordinates with other supports and measures meaningful outcomes."] },
    ],
    faqs: [["What does ABA stand for?", "ABA stands for applied behavior analysis. In autism services, ABA-based approaches may use observation and structured teaching to support selected skills or daily-life needs."], ["Does every autistic child need ABA?", "No. Supports should be selected for the individual; there is no single approach that suits everyone."], ["How many hours of ABA should a child have?", "There is no universal number that is right for every child. Ask the provider to explain the individual rationale, the child’s preferences, other therapies and how progress and well-being will be monitored."], ["Can ABA teach communication?", "Some ABA programs include communication goals, but communication support can also come from speech-language therapy, AAC and other approaches. The child’s communication method and right to refuse should be respected."], ["What should I do if my child is distressed during therapy?", "Tell the provider what you observe and ask them to pause, understand the cause and adjust the plan. Discuss ongoing concerns with the child’s clinician or another qualified professional."]],
    products: [{ label: "Communication and visual learning resources", href: "/shop" }],
    sources: [{ label: "CDC: Treatment and intervention for autism", href: "https://www.cdc.gov/autism/treatment/index.html" }, { label: "Autism Society: ABA FAQ and informed decision resource", href: "https://autismsociety.org/wp-content/uploads/2023/05/Autism_Society_2023_ABA_-FAQ-Resource_05-17-23.pdf" }, { label: "Autistic Self Advocacy Network: What we believe", href: "https://autisticadvocacy.org/about-asan/what-we-believe/" }, { label: "Behavior Analyst Certification Board: Ethics codes", href: "https://www.bacb.com/ethics-information/ethics-codes/" }],
  },
  {
    slug: "autism-symptoms-in-adult-women",
    title: "Autism Symptoms in Adult Women: Traits, Masking and Assessment",
    seoTitle: "Autism Symptoms in Adult Women: Traits and Masking",
    description: "Learn how autism may present in adult women, what masking can feel like, why signs may be missed and how to seek a professional assessment.",
    keyword: "autism symptoms in adult women",
    keywords: ["autism symptoms in adult women", "signs of autism in women", "autistic women masking", "late autism diagnosis women", "adult autism assessment women"],
    published: "2026-11-30", updated: "2026-11-30", readMinutes: 6, tag: "Autism in adults",
    cover: { image: "/blog/autism-in-adults.png", alt: "Illustration of an adult feeling overwhelmed in a crowd", fit: "contain", tint: "#f2eaff", tint2: "#d8c9ff", emoji: ["1f9e0", "1f4ad"] },
    intro: [
      "Some women first consider autism as adults, after years of feeling out of step, working hard to manage social situations or recovering from sensory overload. Autism can be missed when a person has learned strategies to hide or compensate for differences. This is often called masking or camouflaging.",
      "There is no single ‘female autism’ checklist. Autistic women are diverse, and many autistic men and non-binary people also mask. The traits below are reasons someone may want to learn more—not a way to diagnose yourself or another person."
    ],
    sections: [
      { h2: "Possible autism traits in adult women", list: ["Social communication may take deliberate effort: interpreting implied meanings, tone, facial expressions or conversational turn-taking.", "A person may rehearse conversations, copy others’ expressions or social style, or need substantial recovery time after socializing.", "Routines, advance planning or predictability may feel important; unexpected changes may cause stress.", "Interests may be deep, focused or absorbing. The topic itself does not determine whether a person is autistic.", "Sensory experiences may be intense or muted, including sound, light, textures, smells, food or crowded spaces.", "A person may use repetitive movement or another self-regulating routine, sometimes privately or only when safe."] },
      { h2: "What masking can look and feel like", paras: ["Masking can include watching other people to work out what to do, preparing phrases in advance, forcing eye contact, hiding sensory discomfort or suppressing movement. It may help someone get through a situation, but constant effort can be tiring. Some people describe needing quiet recovery time afterward.", "Masking is not proof of autism, and not every autistic person masks. It also should not be treated as a personal failure: people may mask to fit expectations or avoid stigma. Support should make environments more accessible rather than demand that someone camouflage more effectively."] },
      { h2: "Why an adult may not have been identified earlier", paras: ["A person may have had supportive routines, learned to imitate peers, or had traits attributed to anxiety, depression, ADHD or another explanation. Autism can also overlap with other conditions. A clinician considers the person’s lifelong developmental history and current experiences rather than relying on one social media checklist or one isolated trait.", "Women and girls have historically been under-recognized in some diagnostic settings. Current assessment should consider the individual’s own account and the ways traits may have been hidden, while still checking whether diagnostic criteria are met."], figure: { src: "/blog/autism-and-adhd-support.webp", alt: "Illustration showing autism and ADHD as overlapping experiences", caption: "Autism and ADHD can co-occur, but people’s traits vary; an illustration is not a diagnostic guide." } },
      { h2: "How to seek an adult autism assessment", list: ["Write down examples from different stages of life: childhood, education, work, relationships and daily routines.", "Note sensory experiences, communication effort, routines, focused interests and what happens after demanding situations.", "If possible, bring childhood reports or ask someone who knew you as a child to share observations; this may help, but lack of records does not invalidate your experience.", "Ask your primary care clinician about referral options and look for an assessor experienced with autistic adults and women.", "Tell the assessor about other conditions, strengths, support needs and the specific questions you hope the assessment will answer."] },
      { h2: "Support can begin before or without diagnosis", paras: ["You can try practical changes based on what helps: written instructions, sensory breaks, predictable plans, direct communication, reduced masking pressure or workplace adjustments. A formal assessment may help clarify needs and access services, but local systems and eligibility differ.", "If anxiety, depression, exhaustion or another concern is affecting daily life, seek support for that too. You do not have to wait for an autism assessment before discussing mental health or accessibility needs with a professional."] },
    ],
    faqs: [["What are common signs of autism in adult women?", "Possible traits include effortful social communication, sensory differences, a strong preference for predictability, focused interests and masking. No one trait or checklist confirms autism."], ["Can a woman be autistic and make eye contact or have friends?", "Yes. Autism varies widely. A person’s friendships or ability to make eye contact do not by themselves rule autism in or out."], ["What is masking in autism?", "Masking means hiding or compensating for autistic differences in some situations, for example by copying social behavior or suppressing movement. It may be tiring, but experiences vary."], ["Can I be assessed for autism as an adult?", "Yes. Speak with a healthcare professional and ask about an adult assessment with someone experienced in autism. The process and referral routes vary by location."], ["Do online autism tests diagnose adults?", "No. Online questionnaires can prompt reflection but cannot diagnose autism. A qualified clinician assesses developmental history, current traits and other possible explanations."]],
    products: [],
    sources: [{ label: "NHS: Signs of autism in adults", href: "https://www.nhs.uk/conditions/autism/signs-in-adults/" }, { label: "NHS Autism Central: Diagnosis for women and girls", href: "https://www.autismcentral.nhs.uk/guidance/diagnosis-women-and-girls" }, { label: "NIMH: Autism spectrum disorder and diagnosis in adults", href: "https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder" }],
  },
  {
    slug: "three-levels-of-autism",
    title: "What Are the Three Levels of Autism? Support Needs Explained",
    seoTitle: "The Three Levels of Autism: Support Needs Explained",
    description: "A clear guide to autism support levels 1, 2 and 3, what the diagnostic labels mean and why a level cannot describe a whole person.",
    keyword: "what are the three levels of autism",
    keywords: ["three levels of autism", "autism levels 1 2 3", "what do autism levels mean", "level 1 autism support", "level 2 and level 3 autism"],
    published: "2026-12-05", updated: "2026-12-05", readMinutes: 5, tag: "Autism diagnosis & support",
    cover: { image: "/blog/autism-and-adhd-support.webp", alt: "Illustration showing autism and ADHD as overlapping experiences", fit: "contain", tint: "#edf9f7", tint2: "#c5ebe1", emoji: ["1f4ca", "1f4ac"] },
    intro: [
      "The diagnostic system used in the United States describes three autism support levels: Level 1, ‘requiring support’; Level 2, ‘requiring substantial support’; and Level 3, ‘requiring very substantial support.’ People often search for these levels to understand a diagnosis or plan services.",
      "A level is a brief clinical description of support needs—not a measure of intelligence, value, potential or how autistic someone is. Support needs can differ between communication and behavior domains, across environments, and over time."
    ],
    sections: [
      { h2: "The three autism support levels", list: ["Level 1: requires support. A person may need meaningful help with social communication, flexibility, planning, sensory demands or transitions, even if some tasks look manageable from the outside.", "Level 2: requires substantial support. Differences may have a more noticeable effect on communication and flexibility across settings, and the person may need more consistent or explicit assistance.", "Level 3: requires very substantial support. The person may need extensive support with communication, daily routines, transitions or sensory and behavioral needs."] },
      { h2: "Levels are described in two areas", paras: ["Diagnostic criteria consider social communication and interaction, and restricted or repetitive patterns of behavior, interests or activities. Support needs can be different in these two areas. A person’s assessment should explain the actual support needed, rather than reducing the person to a single number.", "Levels describe current support needs in the diagnostic framework. They do not replace an individual plan for communication, health, education, work or daily living."] },
      { h2: "What an autism level does not tell you", list: ["It does not measure intelligence or academic ability.", "It does not tell you whether a person speaks, uses AAC or communicates in a particular way.", "It does not predict a person’s future, personality, interests or quality of life.", "It does not show every support need, strength or co-occurring condition.", "It is not a ranking of whose autism is more valid or deserving of support."] },
      { h2: "Why support needs can vary", paras: ["A person may communicate more easily in a familiar, quiet setting than in a noisy or unpredictable one. Support can also change with health, stress, transitions, environment, expectations and access to accommodations. Someone who seems independent in one area may need substantial help in another.", "This is why it is useful to ask ‘What support helps this person in this situation?’ instead of assuming a level tells the whole story. A level should not be used to deny accommodations or services when a real need is present."] },
      { h2: "Questions to ask after an assessment", list: ["Which support level was assigned in each diagnostic area, and what observations informed it?", "What specific supports are recommended at home, school, work or in the community?", "How can the person communicate preferences, discomfort and refusal?"], after: ["Ask for examples in plain language and request a copy of the report. If support needs change, discuss an updated assessment or plan with a qualified clinician."] },
    ],
    faqs: [["How many levels of autism are there?", "The DSM-5-TR framework describes three support levels: Level 1, Level 2 and Level 3."], ["What is Level 1 autism?", "Level 1 is described as requiring support. The person may still need important support in particular settings or areas of life."], ["Is Level 3 autism the same as non-speaking?", "No. A support level does not determine a person’s communication method. Autistic people may speak, use AAC, sign, gesture or use a combination."], ["Can an autism level change over time?", "Support needs can vary as circumstances, environments and supports change. A clinician may reassess current needs when appropriate."], ["Do autism levels measure intelligence?", "No. Support levels describe support needs under diagnostic criteria; intellectual ability is considered separately."]],
    products: [{ label: "Visual support and communication resources", href: "/shop" }],
    sources: [{ label: "CDC: Clinical testing and diagnosis for autism spectrum disorder", href: "https://www.cdc.gov/autism/hcp/diagnosis/index.html" }, { label: "NIMH: Autism spectrum disorder", href: "https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder" }],
  },
  {
    slug: "early-signs-of-autism-in-toddlers",
    title: "Early Signs of Autism in Toddlers: What to Look For and What to Do Next",
    seoTitle: "Early Signs of Autism in Toddlers: What to Look For",
    description: "Early signs of autism at 12, 18 and 24 months, how screening works, when to talk to your doctor and simple ways to support your toddler at home.",
    keyword: "early signs of autism in toddlers",
    keywords: ["early signs of autism in toddlers", "signs of autism in 2 year olds", "autism signs 18 months", "autism red flags toddler", "when to worry about autism", "M-CHAT autism screening"],
    published: "2026-11-20", updated: "2026-11-20", readMinutes: 9, tag: "Autism diagnosis & support",
    cover: { image: "/blog/early-signs-of-autism.webp", alt: "Illustration of six possible early signs of autism: delayed speech, spinning objects, preferring to play alone, hyperactivity, rejecting cuddles and sleep problems", fit: "contain", fill: "#f4f2ee", tint: "#f4f2ee", tint2: "#e6f4ef", emoji: ["1f50d", "1f46a"] },
    intro: [
      "Maybe your toddler does not turn when you call their name. Maybe they line up cars for a long time but rarely bring a toy to show you. Or maybe a relative said something that has stayed on your mind. Many parents start searching for the early signs of autism with a feeling they cannot quite put into words.",
      "This guide explains what early signs can look like at different ages, why one sign on its own does not mean a child is autistic, how screening works, and what you can do while you wait for answers. You know your child best. If something feels different, it is always reasonable to ask.",
    ],
    sections: [
      {
        h2: "What are the early signs of autism?",
        paras: [
          "Autism affects how a child communicates, connects with others and experiences the world. Early signs usually show up in two areas: social communication (sharing attention, gestures, back-and-forth interaction) and repetitive behaviors or strong preferences (repeated movements, intense interests, sensory differences, a strong need for sameness).",
          "Every child develops at their own pace, and many children who are not autistic show one or two of these signs. What matters is the overall pattern, how often you see it, and whether skills are moving forward. A doctor or specialist looks at the whole picture, not a single behavior.",
        ],
      },
      {
        h2: "Possible signs by age",
        list: [
          "Around 9–12 months: rarely smiles back or shares happy expressions; does not respond to their name most of the time; little babbling back and forth; few gestures such as reaching up to be picked up.",
          "Around 12–18 months: does not point to show you something interesting (for example a plane in the sky); does not look where you point; rarely brings or holds up toys just to share them; few or no single words by 16 months.",
          "Around 18–24 months: little pretend play (feeding a doll, talking on a toy phone); prefers to play alone most of the time; does not copy actions such as clapping or waving; no two-word phrases by 24 months.",
          "At any age: repeats movements such as hand-flapping, rocking or spinning; lines up or sorts toys in the same way and becomes very upset if they are moved; very strong reactions to sounds, textures, lights or smells; intense focus on parts of objects, such as wheels.",
        ],
        after: [
          "Some of these behaviors, like hand-flapping when excited, are not harmful at all. They are listed here only because, together with other signs, they can be part of the picture a clinician looks at.",
        ],
      },
      {
        h2: "The sign that should never wait: loss of skills",
        paras: [
          "If your child stops using words they used to say, stops babbling, waving or responding to people, or loses any skill they had before, contact your child’s doctor promptly. Loss of skills at any age is a reason to ask for an evaluation straight away, whatever the cause turns out to be.",
        ],
      },
      {
        h2: "Sign or simply a late bloomer?",
        paras: [
          "Speech delay on its own does not mean autism. Many late talkers point, gesture, make eye contact, bring toys to share and understand a lot of what is said. Autism is more likely to be considered when social communication is different too, not only the number of words.",
          "A hearing problem can also look like ignoring people or not responding to a name. That is why a hearing test is usually one of the first steps when a toddler’s communication is a concern.",
        ],
      },
      {
        h2: "How autism screening works",
        paras: [
          "In the United States, the American Academy of Pediatrics recommends autism screening for all children at their 18- and 24-month checkups, alongside regular developmental checks. A common tool is the M-CHAT-R/F, a short questionnaire that parents answer about everyday behaviors such as pointing and pretend play.",
          "A screening result is not a diagnosis. A positive result means your child should have a closer look. A negative result does not cancel your concerns: if you still feel something is different, say so. Diagnosis is made by trained professionals such as developmental pediatricians, child psychologists or multidisciplinary teams.",
        ],
      },
      {
        h2: "How to talk to your child’s doctor",
        list: [
          "Write down what you notice, with examples: “She doesn’t look when I point at the dog” is more useful than “she seems different”.",
          "Take short videos of the behavior at home, since toddlers often act differently in a clinic.",
          "Bring a milestone checklist, such as the free CDC milestone tracker, with the skills your child has and has not shown yet.",
          "Ask directly: “Can we do an autism screening?” and “Can we check hearing and refer for a speech-language evaluation?”",
          "Ask about early intervention. In the U.S., children under three can be evaluated through their state’s early intervention program, often without a doctor’s referral.",
        ],
      },
      {
        h2: "What you can do at home while you wait",
        paras: [
          "Waiting lists can be long, but you do not have to wait to start supporting your child. Follow their interests and join their play. Use short, clear words during routines (“shoes on”, “bath time”, “all done”). Pause after fun moments so your child has a chance to ask for “more” in any way: a look, a reach, a sound or a sign.",
          "Visual supports such as picture choices, a simple picture schedule or a core word board can help a toddler understand what is happening and express what they want. These ideas are helpful for any child, whether or not they are later diagnosed as autistic.",
        ],
      },
      {
        h2: "If your child is autistic",
        paras: [
          "A diagnosis does not change who your child is. It gives you a better understanding of how they experience the world and opens the door to support, such as speech-language therapy, occupational therapy and help at preschool. Autistic children grow, learn and communicate in many different ways, and early understanding helps you meet them where they are.",
        ],
      },
    ],
    faqs: [
      ["What are the first signs of autism in a toddler?", "Common early signs include not responding to their name, not pointing to share interest, little back-and-forth babbling or gestures, limited pretend play, repeated movements and strong reactions to sounds or textures. One sign alone does not mean autism."],
      ["At what age can autism be detected?", "Some signs can appear before 12 months, and autism can often be reliably diagnosed by around age 2. Many children are diagnosed later, especially if signs are subtle."],
      ["Can a toddler make eye contact and still be autistic?", "Yes. Some autistic toddlers make eye contact, smile and are affectionate. Autism is identified from the overall pattern of social communication and behavior, not from one trait."],
      ["Is speech delay a sign of autism?", "Speech delay can happen with or without autism. If your toddler is not talking, ask for a hearing test and a speech-language evaluation, and mention any other differences you notice in pointing, play or response to their name."],
      ["What should I do if I think my toddler is autistic?", "Write down what you notice, talk to your child’s doctor, ask for an autism screening and hearing test, and ask about early intervention. You can start supporting communication at home straight away."],
    ],
    products: [
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
      { label: "Visual supports and printables for home", href: "/shop" },
    ],
    sources: [
      { label: "CDC: Signs and symptoms of autism spectrum disorder", href: "https://www.cdc.gov/autism/signs-symptoms/index.html" },
      { label: "CDC: Developmental milestones and acting early", href: "https://www.cdc.gov/act-early/milestones/" },
      { label: "M-CHAT-R/F: Autism screening questionnaire", href: "https://www.mchatscreen.com/" },
      { label: "NIMH: Autism spectrum disorder", href: "https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder" },
    ],
  },
  {
    slug: "autism-meltdown-vs-tantrum",
    title: "Autism Meltdown vs Tantrum: How to Tell the Difference and Help Your Child",
    seoTitle: "Autism Meltdown vs Tantrum: How to Tell and Help",
    description: "What an autism meltdown is, how it differs from a tantrum, what to do during and after one, and how to spot triggers and prevent overload.",
    keyword: "autism meltdown vs tantrum",
    keywords: ["autism meltdown vs tantrum", "how to help a child during an autism meltdown", "autistic meltdown", "how to calm an autistic child", "autism shutdown", "sensory overload child"],
    published: "2026-11-27", updated: "2026-11-27", readMinutes: 9, tag: "Routines & behaviour",
    cover: { image: "/blog/meltdown-calm-support.webp", alt: "Two adults sitting calmly with a child who is relaxing, next to a first-then board on the fridge", tint: "#fbefd9", tint2: "#f3d9a8", emoji: ["1f60c", "1f497"] },
    intro: [
      "From the outside, a meltdown and a tantrum can look the same: crying, shouting, dropping to the floor. But they come from different places, and they need different responses. Treating a meltdown like bad behavior can make it last longer and leave your child feeling unsafe.",
      "This guide explains what is happening during an autistic meltdown, how to tell it apart from a tantrum, what helps in the moment, and how to spot the build-up so you can prevent some meltdowns before they start.",
    ],
    sections: [
      {
        h2: "What is an autism meltdown?",
        paras: [
          "A meltdown is an intense response to being completely overwhelmed. It can be caused by too much sensory input (noise, light, crowds, clothing), too many demands, an unexpected change, pain, hunger, tiredness or a build-up of stress over the day. When the brain reaches its limit, the child loses control of how they react.",
          "A meltdown is not a choice and not manipulation. The child is not trying to get something; they are trying to cope with something that has become too much. Adults experience this too: think of the moment you snap after a long, loud, stressful day.",
        ],
      },
      {
        h2: "Meltdown vs tantrum: the key differences",
        list: [
          "Cause: a tantrum usually happens when a child wants something or does not want to do something. A meltdown happens when a child is overloaded.",
          "Goal: a tantrum often has a goal, and it may stop when the child gets what they want. A meltdown has no goal and does not stop because a demand is removed or a reward is offered.",
          "Audience: a child in a tantrum often checks whether adults are watching. A child in a meltdown is usually not aware of who is around and may not respond to their name.",
          "Control: during a tantrum, a child can often still make some choices and stay safe. During a meltdown, a child may lose control of their body and words, and may hurt themselves without meaning to.",
          "Ending: a tantrum often ends quickly once it is over. A meltdown runs its course slowly, and the child is often exhausted afterwards.",
        ],
        after: [
          "Autistic children can have tantrums too, and a tantrum can tip into a meltdown if the child becomes overloaded. When you are not sure, respond as if it is a meltdown: calm, safe and low on demands.",
        ],
      },
      {
        h2: "Early warning signs: the rumble stage",
        paras: [
          "Most meltdowns do not come out of nowhere. Watch for signs that stress is building: covering ears or eyes, pacing, more repetitive movement, a tense body, repeating the same question, going very quiet or very loud, refusing simple requests, or saying “no” more than usual.",
          "This is the best time to help. Lower the noise, reduce talking and demands, offer a break or a calm space, and give a comfort item or a favorite movement activity. Stopping a meltdown at this stage is much easier than calming one that has already started.",
        ],
      },
      {
        h2: "What to do during a meltdown",
        list: [
          "Keep everyone safe. Move sharp or breakable objects, guide other children away, and if needed, gently move your child to a safer, quieter place.",
          "Use very few words. Speech is hard to process during overload. A short, calm phrase like “You’re safe. I’m here” is enough.",
          "Reduce sensory input: lower lights, turn off music or the TV, offer ear defenders or sunglasses if your child uses them.",
          "Give space, but stay nearby. Some children want a firm hug or deep pressure; others cannot bear touch. Follow what you know works for your child.",
          "Stay as calm as you can. Your slow breathing and quiet body help more than any words.",
          "Wait. A meltdown has to run its course. Asking questions, giving instructions or offering choices can add to the overload.",
        ],
      },
      {
        h2: "What not to do",
        list: [
          "Do not punish a meltdown or threaten consequences. The child cannot control it in that moment.",
          "Do not try to reason, lecture or ask “why” while it is happening.",
          "Do not take away comfort items or calming movements such as rocking or flapping.",
          "Do not crowd the child or let others stare; ask onlookers kindly to give space.",
        ],
      },
      {
        h2: "What is an autistic shutdown?",
        paras: [
          "Not every overload looks loud. In a shutdown, a child may go quiet, freeze, stop talking or responding, lie down, or seem to “switch off”. It is the same overwhelm turned inward. A shutdown needs the same response as a meltdown: a quiet, safe space, few demands and time to recover. It should never be mistaken for calm cooperation or for ignoring you.",
        ],
      },
      {
        h2: "After the meltdown: recovery",
        paras: [
          "Your child may feel tired, embarrassed, confused or upset after a meltdown. Offer water, a snack, rest and a favorite quiet activity. Reassure them that they are not in trouble. Wait until they are fully calm, maybe hours later or the next day, before talking about what happened, and keep that talk short and gentle.",
          "Look after yourself too. Supporting a child through a meltdown is draining. Take a few minutes to breathe and reset when you can.",
        ],
      },
      {
        h2: "How to reduce meltdowns",
        list: [
          "Keep a simple diary for a couple of weeks: time, place, what happened before, and what helped. Patterns often appear, such as the supermarket, the hour before dinner or the end of the school day.",
          "Use visual schedules and first–then boards to make the day predictable and to prepare your child for changes.",
          "Give warnings before transitions: “Two more minutes, then shoes.”",
          "Plan for sensory needs: ear defenders, sunglasses, comfortable clothes, quiet breaks in busy places.",
          "Build in downtime after school, outings and parties, when your child has spent a lot of energy coping.",
          "Make it easy to ask for help: a “break” card, a “stop” sign or the word on their AAC system gives your child a way to say “too much” before it becomes a meltdown.",
        ],
      },
      {
        h2: "When to ask for professional help",
        paras: [
          "Talk to your child’s doctor or care team if meltdowns are very frequent, are getting worse, involve self-injury or put anyone at risk, or if you suspect pain, poor sleep or another medical cause. An occupational therapist can help with sensory needs, and a speech-language therapist can help your child find ways to communicate distress earlier.",
        ],
      },
    ],
    faqs: [
      ["What is the difference between a meltdown and a tantrum?", "A tantrum usually has a goal and can stop when the child gets what they want. A meltdown is a response to overload; the child has lost control and it does not stop because a demand is removed or a reward is offered."],
      ["How do I calm my autistic child during a meltdown?", "Keep them safe, reduce noise and light, use very few calm words, give space while staying close, and wait for it to pass. Avoid questions, instructions and punishments during the meltdown."],
      ["How long does an autistic meltdown last?", "It varies from a few minutes to much longer, depending on the child and how overloaded they are. Recovery afterwards can take longer than the meltdown itself."],
      ["Can you prevent autism meltdowns?", "Not every meltdown can be prevented, but spotting triggers, using visual schedules, warning before changes, planning for sensory needs and giving a way to ask for a break can reduce how often they happen."],
      ["Should I punish my child for a meltdown?", "No. A meltdown is not deliberate behavior. Punishment adds stress and can make future meltdowns more likely. Focus on safety during it and on support and prevention afterwards."],
    ],
    products: [
      { label: "Token economy kits and first–then boards", href: "/shop" },
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
    ],
    sources: [
      { label: "National Autistic Society: Meltdowns", href: "https://www.autism.org.uk/advice-and-guidance/topics/behaviour/meltdowns/all-audiences" },
      { label: "HealthyChildren.org: Temper tantrums", href: "https://www.healthychildren.org/English/family-life/family-dynamics/communication-discipline/Pages/Temper-Tantrums.aspx" },
      { label: "NIMH: Autism spectrum disorder", href: "https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder" },
    ],
  },
  {
    slug: "what-is-stimming",
    title: "What Is Stimming? Why Autistic Children Stim and When to Help",
    seoTitle: "What Is Stimming? Why Autistic Children Stim",
    description: "What stimming is, common examples, why autistic children stim, why most stimming should be left alone, and what to do when a stim causes harm.",
    keyword: "what is stimming",
    keywords: ["what is stimming", "stimming autism", "autistic stimming examples", "hand flapping autism", "should I stop my child stimming", "self-stimulatory behavior"],
    published: "2026-11-22", updated: "2026-11-22", readMinutes: 8, tag: "Understanding autism",
    cover: { image: "/blog/understanding-autism.png", alt: "A parent and child talking calmly with a professional about understanding autism", tint: "#fbeedd", tint2: "#f3d6b4", emoji: ["1f504", "1f497"] },
    intro: [
      "Your child flaps their hands when a favorite song comes on. They rock while watching a video, spin in circles, hum the same sound, or line up their toys again and again. These are all forms of stimming, and they are one of the most common and most misunderstood parts of autism.",
      "This guide explains what stimming is, why autistic children do it, why most stimming is healthy and should be left alone, and what to do in the rare cases when a stim causes harm.",
    ],
    sections: [
      {
        h2: "What does stimming mean?",
        paras: [
          "Stimming is short for self-stimulatory behavior: repeated movements, sounds or actions that a person does to feel good, stay calm, focus or cope. Everyone stims a little. Tapping a pen, bouncing a knee, twirling hair or humming while you work are all stims.",
          "For many autistic people, stimming is more frequent, more visible and more important. It is often a natural, useful way of managing feelings and sensory input, not a problem to be fixed.",
        ],
      },
      {
        h2: "Common types of stimming",
        list: [
          "Movement: hand-flapping, rocking, spinning, jumping, pacing, finger-flicking, walking on tiptoes.",
          "Visual: staring at lights or spinning objects, watching things fall, lining up toys, looking at things from the corner of the eye.",
          "Sounds and words: humming, squealing, repeating words, phrases or lines from shows (often called echolalia), tapping or clicking.",
          "Touch: rubbing a soft fabric, stroking hair, squeezing hands, chewing on clothes or objects.",
          "Smell and taste: smelling objects or people, licking or mouthing things.",
        ],
      },
      {
        h2: "Why do autistic children stim?",
        list: [
          "To calm down: repetitive movement can soothe anxiety and reduce stress, especially in busy, noisy or unfamiliar places.",
          "To manage sensory input: stimming can block out too much input, such as noise, or add input when a child needs more.",
          "To show feelings: many children flap or jump when they are excited or happy. It is their way of expressing joy.",
          "To focus: some children concentrate better when they can move, fidget or hum.",
          "To communicate: an increase in stimming can tell you a child is overwhelmed, bored, excited or in pain.",
        ],
      },
      {
        h2: "Should I stop my child from stimming?",
        paras: [
          "In most cases, no. Harmless stimming is helpful for your child. Many autistic adults describe being told to keep their hands still as children, and say that holding back stims made them more anxious and exhausted. Stopping a stim usually takes away a coping tool without solving the feeling behind it.",
          "A useful question is: “Is this stim causing harm to my child or someone else?” If the only problem is that it looks unusual, the kindest response is usually to let it be, and to help other people understand.",
        ],
      },
      {
        h2: "When stimming needs support",
        paras: [
          "Some stims do need attention: head-banging, biting, hitting, scratching or picking skin, mouthing unsafe objects, or a stim that stops a child from taking part in things they want to do. Do not simply block or punish the stim. Instead, look for the reason behind it: pain, overload, anxiety, boredom or an unmet need.",
          "Then reduce the trigger where you can, and offer a safer stim that meets the same need: a chewy necklace instead of shirt sleeves, a squeeze toy instead of pinching, a crash mat or deep-pressure hug instead of head-banging. A sudden increase in self-injury, especially head-banging, should be discussed with your child’s doctor, as pain (for example ear or tooth pain) can be a cause.",
        ],
      },
      {
        h2: "How to support healthy stimming",
        list: [
          "Make space for it: allow movement breaks and fidget toys at home and school.",
          "Notice patterns: more stimming may mean your child is excited, tired or overloaded. Use it as information.",
          "Offer sensory tools your child likes: wobble cushions, fidgets, chewables, a trampoline, a swing, music.",
          "Talk to school about accepting harmless stims, and include this in support plans if needed.",
          "Help siblings and relatives understand that stimming is a normal part of how your child feels and copes.",
        ],
      },
      {
        h2: "Stimming is not only an autism trait",
        paras: [
          "Children with ADHD, anxiety, sensory processing differences and many other children (and adults) stim too. Stimming alone does not mean a child is autistic. If you have questions about your child’s development, talk to their doctor, who can look at the whole picture.",
        ],
      },
    ],
    faqs: [
      ["What is stimming in autism?", "Stimming means repeated movements, sounds or actions, such as hand-flapping, rocking or humming, that help an autistic person calm down, manage sensory input, focus or express feelings."],
      ["Is stimming bad?", "No. Most stimming is harmless and helpful. It only needs support when it causes injury, is unsafe, or stops a child from doing things they want to do."],
      ["Should I stop my child from hand-flapping?", "Usually not. Hand-flapping is often a sign of excitement or a way to cope. Stopping it can increase stress without helping the child."],
      ["Do non-autistic people stim?", "Yes. Tapping, fidgeting, humming and twirling hair are all forms of stimming. Autistic people often stim more often and more visibly."],
      ["What should I do if my child’s stimming is harmful?", "Look for the cause, such as pain or overload, reduce triggers where you can, offer a safer stim that meets the same need, and talk to your child’s doctor or occupational therapist."],
    ],
    products: [
      { label: "Hands-on and sensory-friendly learning resources", href: "/shop" },
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
    ],
    sources: [
      { label: "National Autistic Society: Stimming", href: "https://www.autism.org.uk/advice-and-guidance/topics/behaviour/stimming/all-audiences" },
      { label: "NIMH: Autism spectrum disorder", href: "https://www.nimh.nih.gov/health/publications/autism-spectrum-disorder" },
    ],
  },
  {
    slug: "signs-of-adhd-in-children",
    title: "Signs of ADHD in Children: What Parents Should Know",
    seoTitle: "Signs of ADHD in Children: A Parent's Guide",
    description: "The signs of ADHD in children by type, how ADHD differs from typical childhood energy, how it is diagnosed and practical ways to help at home and school.",
    keyword: "signs of ADHD in children",
    keywords: ["signs of ADHD in children", "ADHD symptoms in kids", "inattentive ADHD in girls", "how is ADHD diagnosed in children", "ADHD and autism", "how to help a child with ADHD at home"],
    published: "2026-12-12", updated: "2026-12-12", readMinutes: 9, tag: "ADHD & attention",
    cover: { image: "/blog/adhd-attention.webp", alt: "A distracted child at a desk with homework, surrounded by doodles and wandering thoughts", tint: "#e3e8f0", tint2: "#bfcadb", emoji: ["1f3af", "1f4a1"] },
    intro: [
      "All children lose focus, forget things and run around sometimes. That is part of being a child. But for some children, trouble with attention, activity and impulse control is much stronger than for others their age, shows up everywhere they go, and makes everyday life hard. That may be ADHD.",
      "ADHD (attention-deficit/hyperactivity disorder) is one of the most common childhood conditions: in the United States, about 1 in 9 children aged 3 to 17 have been diagnosed at some point, according to CDC survey data. This guide explains the signs, how ADHD is diagnosed, and how you can help your child at home and at school.",
    ],
    sections: [
      {
        h2: "The three types of ADHD",
        list: [
          "Mostly inattentive: the child mainly has trouble paying attention, organizing and finishing tasks. They may seem dreamy or quiet, so this type is often missed, especially in girls.",
          "Mostly hyperactive-impulsive: the child mainly finds it very hard to sit still, wait or think before acting.",
          "Combined: the child shows strong signs of both. This is the most commonly diagnosed type.",
        ],
      },
      {
        h2: "Signs of inattention",
        list: [
          "Makes careless mistakes and misses details in schoolwork.",
          "Has trouble staying focused on tasks or play, especially things that are not interesting to them.",
          "Does not seem to listen when spoken to directly.",
          "Starts tasks but does not finish them; struggles with instructions that have several steps.",
          "Finds it hard to organize belongings, time and homework.",
          "Avoids tasks that need long mental effort.",
          "Often loses things like pencils, books, water bottles and jackets.",
          "Is easily distracted and forgetful in daily routines.",
        ],
      },
      {
        h2: "Signs of hyperactivity and impulsivity",
        list: [
          "Fidgets, squirms or taps constantly.",
          "Gets up when they are expected to stay seated, such as in class or at meals.",
          "Runs or climbs at times when it is not appropriate; older children may just feel very restless.",
          "Finds it hard to play quietly.",
          "Seems always “on the go”, as if driven by a motor.",
          "Talks a lot, blurts out answers and interrupts others.",
          "Finds it very hard to wait for a turn.",
        ],
      },
      {
        h2: "Normal energy or ADHD?",
        paras: [
          "Lots of young children are active and easily distracted. What points toward ADHD is when the signs are much stronger than in other children of the same age, have lasted at least six months, appear in more than one place (for example at home and at school), started before age 12, and cause real problems with learning, friendships or family life.",
          "Other things can look like ADHD: poor sleep, hearing or vision problems, anxiety, learning difficulties such as dyslexia, stress at home, or some medical conditions. A good assessment checks for these as well.",
        ],
      },
      {
        h2: "How ADHD is diagnosed",
        paras: [
          "There is no single test for ADHD. A pediatrician, child psychiatrist or psychologist gathers information from you, your child and usually your child’s teachers, often using standard rating scales. They look at how long the signs have been present, where they happen, and how much they affect daily life. ADHD can be diagnosed from age 4.",
          "Bring examples from home, school reports and teacher comments to the appointment. If your child has other needs, such as autism, speech delay or learning difficulties, mention these too.",
        ],
      },
      {
        h2: "ADHD and autism",
        paras: [
          "ADHD and autism often occur together. Many autistic children also have signs of ADHD, and since 2013 the diagnostic manual has allowed both diagnoses at the same time. If your child has one diagnosis but some needs do not seem explained by it, it is reasonable to ask about the other.",
        ],
      },
      {
        h2: "How ADHD is treated",
        paras: [
          "Treatment is planned for each child. For children aged 4 to 5, guidance from the American Academy of Pediatrics recommends starting with parent training in behavior management, often called parent training. For children 6 and older, the recommendation is usually a combination of medication and behavioral support, along with help at school. Your child’s doctor can explain the options and their benefits and side effects.",
        ],
      },
      {
        h2: "How to help a child with ADHD at home",
        list: [
          "Keep routines predictable. A visual schedule for mornings and bedtime reduces reminders and arguments.",
          "Give one instruction at a time, close up, with eye contact or a gentle touch, and ask your child to repeat it back.",
          "Break big tasks into small steps, and use a timer for short bursts of work followed by a movement break.",
          "Praise effort and success straight away and specifically: “You put your shoes on the first time I asked!”",
          "Use a token board or reward chart for one or two goals at a time.",
          "Make room for movement: fidgets, standing while doing homework, active play before focus tasks.",
          "Protect sleep, regular meals and outdoor time, which all affect attention.",
        ],
      },
      {
        h2: "Support at school",
        paras: [
          "Children with ADHD may be able to get support at school, such as seating near the teacher, extra time, movement breaks, written instructions or a reduced homework load. In the U.S., this may come through a 504 plan or, if learning is significantly affected, an IEP. Ask your child’s teacher or school psychologist how to start.",
        ],
      },
    ],
    faqs: [
      ["What are the first signs of ADHD in a child?", "Common early signs include being much more active, impulsive or distractible than other children of the same age, trouble following instructions, losing things, interrupting and finding it very hard to wait."],
      ["At what age can ADHD be diagnosed?", "ADHD can be diagnosed from age 4. Signs must have started before age 12 and lasted at least six months."],
      ["Can a child have ADHD without being hyperactive?", "Yes. In the mostly inattentive type, a child may be quiet and dreamy but struggle to focus, organize and finish tasks. This type is often missed, especially in girls."],
      ["Can a child have both ADHD and autism?", "Yes. ADHD and autism often occur together, and both can be diagnosed in the same child."],
      ["Is ADHD caused by bad parenting or too much screen time?", "No. ADHD is a neurodevelopmental condition with strong genetic links. Parenting strategies and routines can help a child manage it, but they do not cause it."],
    ],
    products: [
      { label: "Bloom Focus: attention training games", href: "/apps/bloom-focus" },
      { label: "Token economy kits and visual routine printables", href: "/shop" },
    ],
    sources: [
      { label: "CDC: Symptoms of ADHD", href: "https://www.cdc.gov/adhd/signs-symptoms/index.html" },
      { label: "CDC: Data and statistics on ADHD", href: "https://www.cdc.gov/adhd/data/index.html" },
      { label: "NIMH: Attention-deficit/hyperactivity disorder", href: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd" },
    ],
  },
  {
    slug: "potty-training-autistic-child",
    title: "Potty Training an Autistic Child: A Step-by-Step Visual Guide",
    seoTitle: "Potty Training an Autistic Child: Step-by-Step",
    description: "Readiness signs, a picture-based toilet routine, sensory tips, rewards and what to do about setbacks when potty training an autistic child.",
    keyword: "potty training autistic child",
    keywords: ["potty training autistic child", "toilet training autism", "autism potty training visual schedule", "toilet training sensory issues", "autistic child won't poop on toilet", "potty training nonverbal child"],
    published: "2026-11-29", updated: "2026-11-29", readMinutes: 9, tag: "Daily living skills",
    cover: { image: "/blog/life-skills-daily-routine.webp", alt: "Life skills for children with special needs: bathing, eating, getting dressed, studying, brushing teeth, using the toilet, sleeping, exercise and hobbies", fit: "contain", fill: "#ffffff", tint: "#ffffff", tint2: "#e4f5f9", emoji: ["1f4cb", "1f31f"] },
    intro: [
      "Potty training can take longer for autistic children, and many parents feel worried or judged when it does not happen on the usual timeline. That is normal. Autistic children may find the toilet noisy, cold or confusing, may not notice body signals easily, and often need routines to be very clear before they feel safe.",
      "The good news is that most autistic children can learn to use the toilet with a calm, visual, step-by-step approach. This guide shows you how to get ready, how to build a toilet routine with pictures, how to handle sensory challenges and what to do about setbacks.",
    ],
    sections: [
      {
        h2: "Signs your child may be ready",
        list: [
          "Stays dry for one to two hours at a time, or wakes up dry from a nap.",
          "Has fairly regular bowel movements.",
          "Shows they notice a wet or dirty diaper: pulling at it, hiding, going quiet or coming to you.",
          "Can sit for a short time and follow a simple one-step direction.",
          "Can pull pants down and up with some help.",
        ],
        after: [
          "Your child does not need to talk to start. Many nonspeaking children learn to use the toilet with pictures, signs or AAC. Age matters less than these signs; some autistic children are ready at 3, others at 5 or later.",
        ],
      },
      {
        h2: "Check for constipation first",
        paras: [
          "Constipation and painful bowel movements are common in autistic children and are one of the biggest reasons for refusing the toilet or holding in poop. If your child has hard stools, strains, goes less than three times a week or has stomach pain, talk to their doctor before you start, and again if problems appear during training.",
        ],
      },
      {
        h2: "Make a visual toilet routine",
        paras: [
          "Break using the toilet into small steps and show each one with a picture: pants down, sit, pee or poop, wipe, pants up, flush, wash hands, dry hands. Stick the sequence on the wall next to the toilet, at your child’s eye level. Point to each step as you go, using the same short words every time.",
          "Photos of your own bathroom often work better than general pictures. A short social story, a few pages with pictures explaining “When I need to pee, I go to the toilet”, can help your child understand what will happen before you begin.",
        ],
      },
      {
        h2: "Step by step: how to start",
        list: [
          "Practice the routine with diapers on first: walk to the bathroom, sit on the toilet fully dressed, flush, wash hands. Make it familiar and pleasant.",
          "Move diaper changes into the bathroom, and if possible tip poop from the diaper into the toilet so your child connects poop with the toilet.",
          "Choose a calm time with no big changes coming, such as a new school or a house move.",
          "Switch to underwear during the day when you start. Your child needs to feel wetness to learn.",
          "Take your child to the toilet on a regular schedule, for example every 30 to 60 minutes and 15 to 20 minutes after meals and drinks. Use a timer so it feels predictable.",
          "Sit for a short time only, 1 to 3 minutes, with a favorite book or song. If nothing happens, that is fine; try again later.",
          "Celebrate success immediately with a small reward your child loves, given right there in the bathroom.",
          "Stay calm about accidents. Say “Pee goes in the toilet”, help clean up and move on, with no scolding.",
        ],
      },
      {
        h2: "Sensory tips that make a big difference",
        list: [
          "Noise: a loud flush or hand dryer can be scary. Flush after your child leaves, put the lid down first, or offer ear defenders.",
          "Feeling unsafe: use a child-size seat insert and a footstool so feet are flat and the body feels steady. This also makes pooping easier.",
          "Cold: warm the seat, or use a padded seat cover.",
          "Wiping: try soft wet wipes if toilet paper feels unpleasant.",
          "Light and smell: a softer light or a familiar smell can make the room calmer.",
        ],
      },
      {
        h2: "Use rewards the right way",
        paras: [
          "A small, special reward that is only used for the toilet works best: a sticker, a favorite song, bubbles, a tiny treat or a token on a token board. Give it straight away after success. As your child gets more confident, move from a reward every time to praise and an occasional reward, then just praise.",
        ],
      },
      {
        h2: "Common challenges",
        list: [
          "Pees on the toilet but will not poop there: this is very common. Check for constipation, keep tipping poop from the diaper into the toilet, and let your child sit on the toilet with a diaper on at first if that is the only way they will go.",
          "Will not sit at all: go back a step. Practice sitting fully dressed for a few seconds with a favorite toy, and slowly build up.",
          "Does not show they need to go: stay with the timed schedule, and teach a way to ask, such as a toilet picture card, a sign or the word on their AAC device.",
          "Setbacks after a change: illness, holidays or a new school can bring accidents back. Return to the schedule and pictures without blame.",
        ],
      },
      {
        h2: "When to ask for help",
        paras: [
          "Talk to your child’s doctor if there is pain, blood, ongoing constipation or a sudden loss of toilet skills. An occupational therapist can help with sensory and motor challenges, and many children learn nighttime dryness much later than daytime, which is normal.",
        ],
      },
    ],
    faqs: [
      ["At what age should an autistic child be potty trained?", "There is no fixed age. Many autistic children learn later than average, often between 3 and 5 or older. Readiness signs matter more than age."],
      ["How do I potty train a nonverbal autistic child?", "Use a picture sequence of the toilet routine, a timed schedule, and teach a simple way to ask, such as a toilet picture card, a sign or a word on an AAC device."],
      ["Why won’t my autistic child poop on the toilet?", "Common reasons include constipation, fear, the feeling of sitting without support, or the change from the diaper. Check with a doctor for constipation and make the change in small steps."],
      ["Should I use pull-ups or underwear?", "Underwear during the day usually works better, because your child can feel when they are wet. Pull-ups can still be used for nighttime and long trips."],
      ["Do visual schedules help with potty training?", "Yes, for many autistic children. A picture sequence by the toilet shows each step clearly and makes the routine predictable."],
    ],
    products: [
      { label: "Token economy kits for rewards", href: "/shop" },
      { label: "Nectar to Honey token economy kit", href: "/shop/tokens-nectar-to-honey-a4" },
    ],
    sources: [
      { label: "HealthyChildren.org: Toilet training", href: "https://www.healthychildren.org/English/ages-stages/toddler/toilet-training/Pages/default.aspx" },
      { label: "National Autistic Society: Toilet training", href: "https://www.autism.org.uk/advice-and-guidance/topics/physical-health/toilet-training" },
    ],
  },
  {
    slug: "what-is-an-iep",
    title: "What Is an IEP? A Parent’s Guide to Special Education Support",
    seoTitle: "What Is an IEP? A Parent's Guide to Special Ed",
    description: "What an IEP is, who qualifies, how to request an evaluation, what goes into the plan, how it differs from a 504 plan and how to prepare for the meeting.",
    keyword: "what is an IEP",
    keywords: ["what is an IEP", "IEP for autism", "how to get an IEP", "IEP vs 504 plan", "IEP meeting tips for parents", "special education evaluation"],
    published: "2026-12-03", updated: "2026-12-03", readMinutes: 10, tag: "School & special education",
    cover: { image: "/blog/special-education-school.avif", alt: "A teacher sounding out letters one-to-one with a child while classmates read together in a classroom", tint: "#fdf0d9", tint2: "#f5d9a6", emoji: ["1f3eb", "1f4cb"] },
    intro: [
      "If your child is struggling at school because of autism, ADHD, a speech or language delay, a learning disability or another need, you may have heard the word “IEP”. An IEP can make a huge difference to a child’s school life, but the process can feel confusing and full of jargon.",
      "This guide explains in plain language what an IEP is, who qualifies, how to ask for one, what goes into it and how to prepare for the meeting. It is based on U.S. federal law; states and districts add their own details, so check your local rules too.",
    ],
    sections: [
      {
        h2: "What is an IEP?",
        paras: [
          "An IEP (Individualized Education Program) is a written plan for a child who receives special education in a U.S. public school. It describes how your child is doing now, the goals they will work toward over the year, and the services, support and changes the school will provide to help them reach those goals.",
          "IEPs are required by a federal law called IDEA (the Individuals with Disabilities Education Act). Under IDEA, eligible children have the right to a free appropriate public education, often shortened to FAPE. Services can start at age 3 and continue until high school graduation or age 21 (sometimes 22, depending on the state).",
        ],
      },
      {
        h2: "Who qualifies for an IEP?",
        paras: [
          "To qualify, two things must be true: your child has a disability in one of the categories listed in IDEA, and that disability affects their learning or progress at school so that they need specially designed instruction. The 13 categories include autism, speech or language impairment, specific learning disability (such as dyslexia), other health impairment (which often covers ADHD), intellectual disability, emotional disturbance, and hearing or visual impairment.",
          "A medical diagnosis on its own does not automatically mean an IEP, and a child does not need a diagnosis to be evaluated. The school decides eligibility through its own evaluation, with you as part of the team.",
        ],
      },
      {
        h2: "How to get an IEP: step by step",
        list: [
          "Request an evaluation in writing. Send a dated letter or email to the school principal or special education director saying you are concerned about your child’s learning and asking for a full special education evaluation. Keep a copy.",
          "Give consent. The school must get your written permission before evaluating your child.",
          "The evaluation. Specialists such as a school psychologist, speech-language pathologist or occupational therapist assess your child in all areas of concern. Under federal law, this must be completed within 60 days of your consent, unless your state sets a different timeline.",
          "The eligibility meeting. You and the team review the results and decide whether your child qualifies. You can ask for a copy of the reports before the meeting.",
          "Writing the IEP. If your child is eligible, the team, including you, writes the IEP within 30 days.",
          "Services begin, and progress is reported to you regularly, often as often as report cards.",
          "The IEP is reviewed at least once a year, and your child is reevaluated at least every three years.",
        ],
      },
      {
        h2: "What is in an IEP?",
        list: [
          "Present levels: a description of how your child is doing now in learning, communication, behavior, social skills and daily living, including strengths.",
          "Annual goals: specific, measurable goals for the year, for example “Sam will request a break using his AAC device in 4 out of 5 opportunities.”",
          "Special education and related services: such as speech therapy, occupational therapy, counseling or a classroom aide, with how often and how long.",
          "Accommodations: changes to how your child learns or is tested, like extra time, visual schedules, movement breaks or a quiet space.",
          "Placement: how much time your child spends in general education classrooms. The law says children should learn with non-disabled peers as much as appropriate.",
          "How progress will be measured and reported to you.",
          "Transition planning: from age 16 (earlier in some states), goals and services for life after school.",
        ],
      },
      {
        h2: "IEP vs 504 plan",
        paras: [
          "A 504 plan comes from a different law (Section 504 of the Rehabilitation Act). It gives accommodations, such as extra time or preferential seating, to students whose disability limits a major life activity, but who may not need specialized instruction. An IEP is usually more detailed and includes special education services and measurable goals.",
          "Some children start with a 504 plan and move to an IEP if they need more support, or the other way around. If your child is turned down for an IEP, ask whether a 504 plan is an option.",
        ],
      },
      {
        h2: "How to prepare for an IEP meeting",
        list: [
          "Read the evaluation reports before the meeting and write down your questions.",
          "Make a one-page summary of your child: strengths, interests, what helps, what is hard, and your top three priorities.",
          "Bring examples: homework, notes from therapists, a short video of how your child communicates at home.",
          "Bring a support person, such as a partner, friend or advocate. You are allowed to.",
          "Ask how each goal will be measured and who is responsible for it.",
          "You do not have to sign at the meeting. You can take the draft home to read before agreeing.",
        ],
      },
      {
        h2: "Your rights as a parent",
        paras: [
          "You are an equal member of the IEP team. You have the right to take part in meetings, see your child’s records, get written notice before the school changes your child’s services, and disagree. If you disagree with the school’s evaluation, you can ask for an independent educational evaluation (IEE), sometimes at the school’s expense. Every state also has free Parent Training and Information Centers that help families understand the process.",
        ],
      },
      {
        h2: "Outside the United States",
        paras: [
          "Other countries use different plans and names: in England, for example, an Education, Health and Care plan (EHCP); in other places, an individual learning or support plan. The basic ideas are similar: assess the child’s needs, set clear goals and agree on the support. Ask your child’s school or local education authority how it works where you live.",
        ],
      },
    ],
    faqs: [
      ["What does IEP stand for?", "IEP stands for Individualized Education Program. It is a written plan for a child in a U.S. public school who qualifies for special education services."],
      ["Does an autism diagnosis automatically mean an IEP?", "No. Autism is one of the eligibility categories, but the school must also find that it affects your child’s learning so that they need specially designed instruction."],
      ["How do I request an IEP evaluation?", "Send a dated letter or email to the school principal or special education director asking for a full evaluation and describing your concerns. Keep a copy."],
      ["What is the difference between an IEP and a 504 plan?", "An IEP provides special education services and measurable goals under IDEA. A 504 plan provides accommodations, such as extra time, under a civil rights law, for students who do not need specialized instruction."],
      ["How often is an IEP reviewed?", "At least once a year, with a full reevaluation at least every three years. You can request a meeting at any time if you have concerns."],
    ],
    products: [
      { label: "Nexia Bridge: one shared plan for the parent, therapists and teachers", href: "/apps/nexia-bridge" },
      { label: "Visual supports for the classroom and home", href: "/shop" },
    ],
    sources: [
      { label: "U.S. Department of Education: Individuals with Disabilities Education Act (IDEA)", href: "https://sites.ed.gov/idea/" },
      { label: "Center for Parent Information and Resources: The IEP", href: "https://www.parentcenterhub.org/iep-overview/" },
      { label: "U.S. Department of Education: Protecting students with disabilities (Section 504)", href: "https://www.ed.gov/about/offices/list/ocr/504faq.html" },
    ],
  },
  {
    slug: "signs-of-dyslexia-in-children",
    title: "Early Signs of Dyslexia in Children and How to Help at Home",
    seoTitle: "Early Signs of Dyslexia in Children and How to Help",
    description: "Early signs of dyslexia in preschool and school-age children, common myths, how dyslexia is assessed and proven ways to support reading at home.",
    keyword: "signs of dyslexia in children",
    keywords: ["signs of dyslexia in children", "early signs of dyslexia", "dyslexia in kindergarten", "how to help a child with dyslexia at home", "dyslexia test for kids", "letter reversals dyslexia"],
    published: "2026-12-07", updated: "2026-12-07", readMinutes: 9, tag: "Reading & learning",
    cover: { image: "/blog/dyslexia-reading-learning.png", alt: "An open book with a light bulb, music notes and globes rising from its pages", tint: "#e6f2fb", tint2: "#bfdcf3", emoji: ["1f4d6", "1f524"] },
    intro: [
      "Your child is bright, curious and good with words when they talk, but reading just will not click. They guess at words, avoid books, or read slowly and get tired quickly. You may be wondering if it could be dyslexia.",
      "Dyslexia is a common learning difference that affects reading and spelling. It has nothing to do with intelligence, and with the right teaching, children with dyslexia can become good readers. This guide explains the early signs, clears up common myths, and shows you how to get an assessment and help at home.",
    ],
    sections: [
      {
        h2: "What is dyslexia?",
        paras: [
          "Dyslexia is a specific learning difficulty that mainly affects accurate and fluent word reading and spelling. At its core is usually a difficulty with phonological processing: hearing, separating and working with the individual sounds in words, and linking those sounds to letters.",
          "It is common. Estimates vary with the definition used, but around 1 in 10 people show signs of dyslexia, and it often runs in families. It is lifelong, but skilled teaching makes a big difference, especially when it starts early.",
        ],
      },
      {
        h2: "Early signs in preschool (ages 3–5)",
        list: [
          "Late talking, or mixing up the sounds in longer words (“pasghetti” for spaghetti) for longer than other children.",
          "Difficulty learning nursery rhymes or noticing that words rhyme.",
          "Trouble learning the letters of the alphabet, even the letters in their own name.",
          "Difficulty remembering the names of colors, shapes or familiar objects quickly.",
          "A parent or sibling who had difficulty learning to read.",
        ],
      },
      {
        h2: "Signs in early school years (ages 5–7)",
        list: [
          "Finds it hard to link letters with their sounds.",
          "Cannot sound out simple words such as “cat” or “map”, or blend sounds together.",
          "Guesses words from the first letter or the picture instead of reading them.",
          "Reads very slowly and with a lot of effort; gets tired or upset when reading.",
          "Spells the same word in different ways, or spelling looks very different from the sounds of the word.",
          "Avoids reading, or says reading is “boring” or “too hard”.",
        ],
      },
      {
        h2: "Signs in older children (age 7+)",
        list: [
          "Reads slowly and inaccurately, skipping small words or word endings.",
          "Has great ideas when talking but writes much less, or uses simpler words when writing.",
          "Struggles to learn spellings, even after practice.",
          "Finds reading aloud stressful and avoids it.",
          "Has trouble reading word problems in math, even when they understand the math.",
          "Takes much longer than classmates to finish homework.",
        ],
      },
      {
        h2: "Common myths about dyslexia",
        list: [
          "Myth: children with dyslexia see letters backwards. Many young children reverse b and d; it is a normal stage. Dyslexia is mainly about sounds, not vision.",
          "Myth: dyslexia means low intelligence. Dyslexia occurs across all levels of ability.",
          "Myth: they will grow out of it. Children do not outgrow dyslexia, but they can learn to read well with the right teaching.",
          "Myth: you have to wait until a child fails to test. Early signs can be spotted from preschool, and early help works best.",
          "Myth: special glasses or colored overlays cure dyslexia. Research does not support these as treatments.",
        ],
      },
      {
        h2: "How dyslexia is assessed",
        paras: [
          "Start by talking to your child’s teacher and doctor. The doctor can check hearing and vision, which should always be ruled out. A full assessment is usually done by an educational psychologist, a school psychologist or a specialist teacher, who tests skills such as phonological awareness, word reading, nonsense-word reading, spelling, reading speed and language understanding.",
          "In the United States, you can ask the school in writing for a special education evaluation; children with dyslexia may qualify for an IEP under “specific learning disability” or for a 504 plan. In other countries, ask the school about their assessment route.",
        ],
      },
      {
        h2: "What helps: structured literacy",
        paras: [
          "Children with dyslexia learn best with explicit, systematic teaching of how sounds and letters work, often called structured literacy or systematic phonics. Skills are taught step by step, in a clear order, with lots of practice and review. Multisensory activities, such as saying a sound while tracing the letter or tapping out the sounds in a word, are commonly used alongside this teaching.",
        ],
      },
      {
        h2: "How to help a child with dyslexia at home",
        list: [
          "Read aloud to your child every day, including books above their reading level. This builds vocabulary and a love of stories.",
          "Play sound games: “What rhymes with hat?”, “What sound does ‘sun’ start with?”, clapping the syllables in names.",
          "Practice little and often: 10 minutes a day works better than one long session.",
          "Use decodable books that only contain the letter sounds your child has learned.",
          "Let your child listen to audiobooks to enjoy stories without the stress of decoding.",
          "Praise effort, not only results, and remind your child that dyslexia is a different way of learning, not a lack of intelligence.",
          "Ask about classroom support, such as extra time, reduced copying from the board and text-to-speech tools.",
        ],
      },
    ],
    faqs: [
      ["What are the first signs of dyslexia?", "Early signs include difficulty learning rhymes, trouble learning letter names and sounds, mixing up sounds in long words and a family history of reading difficulties."],
      ["At what age can dyslexia be diagnosed?", "Signs can be noticed in preschool, and many children are assessed from around age 5 to 7 once reading instruction has started. You do not need to wait for a child to fall far behind."],
      ["Is reversing letters a sign of dyslexia?", "Reversing b and d is common in all young children learning to write. On its own it is not a sign of dyslexia; difficulties with sounds and reading are more important signs."],
      ["Can a child with dyslexia learn to read?", "Yes. With explicit, structured teaching of sounds and letters, most children with dyslexia learn to read, although it may take more time and practice."],
      ["Is dyslexia related to autism or ADHD?", "They are different conditions, but they can occur together. ADHD and dyslexia in particular often co-occur, so a good assessment considers both attention and reading."],
    ],
    products: [
      { label: "Spell Pals: fun spelling and reading for ages 4 to 9", href: "/apps/spell-pals" },
      { label: "Grammar e-books and reading printables", href: "/shop" },
    ],
    sources: [
      { label: "International Dyslexia Association: Dyslexia basics", href: "https://dyslexiaida.org/dyslexia-basics/" },
      { label: "Yale Center for Dyslexia & Creativity", href: "https://dyslexia.yale.edu/" },
      { label: "NHS: Dyslexia", href: "https://www.nhs.uk/conditions/dyslexia/" },
    ],
  },
  {
    slug: "impulsive-behavior-in-children",
    title: "Impulsive Behavior in Children: Causes, Signs and Calm Ways to Respond",
    seoTitle: "Impulsive Behavior in Children: Causes and Help",
    description: "What impulsive behavior in children looks like, what is typical by age, common causes such as ADHD and autism, and calm ways to respond and teach self-control.",
    keyword: "impulsive behavior in children",
    keywords: ["impulsive behavior in children", "impulsive child", "how to help an impulsive child", "impulsive behavior in toddlers", "impulse control problems in children", "impulsivity ADHD autism"],
    published: "2026-11-26", updated: "2026-11-26", readMinutes: 9, tag: "Understanding behavior",
    cover: { image: "/blog/understanding-behavior.avif", alt: "A teacher calmly guiding a child through classwork, next to a proud child holding a test marked A+", tint: "#fdf0d6", tint2: "#f6d9a0", emoji: ["26a1", "1f9e0"] },
    intro: [
      "Grabbing a toy from a friend. Running into the road after a ball. Shouting out an answer before the teacher finishes the question. Hitting out when they are angry, then saying sorry a minute later. Impulsive behavior means acting first and thinking later, and it is one of the most common reasons parents and teachers feel worn out.",
      "Every child is impulsive sometimes, because self-control is a skill that takes many years to develop. This guide explains what is typical at each age, what can make impulsivity stronger, how to respond calmly in the moment and how to teach the skills that help a child stop and think.",
    ],
    sections: [
      {
        h2: "What does impulsive behavior look like?",
        list: [
          "Acting without thinking about what will happen, such as climbing too high or running off in a parking lot.",
          "Grabbing, pushing or hitting when frustrated or excited.",
          "Interrupting, blurting out answers and finding it very hard to wait for a turn.",
          "Touching things they have been asked not to touch.",
          "Saying hurtful things in the heat of the moment, then regretting them.",
          "Rushing through tasks and making careless mistakes.",
          "Changing quickly from one activity to the next.",
        ],
      },
      {
        h2: "Is impulsive behavior normal for my child’s age?",
        paras: [
          "Impulse control depends on a set of brain skills called executive functions: stopping, holding information in mind and switching between thoughts. The part of the brain that manages these skills develops slowly throughout childhood and keeps maturing into the mid-twenties.",
          "So a toddler who grabs, throws and cannot wait is usually right on track. Between about 3 and 7 years, most children make big gains: they start to wait a few minutes, follow simple rules in games and use words instead of hands more often. By school age, occasional impulsive moments are still normal, especially when a child is tired, hungry, excited or upset.",
        ],
      },
      {
        h2: "What can make impulsivity stronger?",
        list: [
          "ADHD: strong, ongoing impulsivity at home and at school is one of the core signs of the hyperactive-impulsive and combined types of ADHD.",
          "Autism: some autistic children find waiting, transitions and unexpected changes very hard, or seek out sensory input in ways that look impulsive.",
          "Speech and language delay: a child who cannot yet say “Stop, that’s mine” may push or grab instead.",
          "Tiredness, hunger and poor sleep: these reduce self-control in every child (and adult).",
          "Anxiety and stress: worry, family changes or difficult experiences can make children more reactive.",
          "Overload: noisy, busy places and too many demands leave less energy for stopping and thinking.",
        ],
      },
      {
        h2: "How to respond in the moment",
        list: [
          "Safety first. Calmly stop the action if anyone could get hurt: hold a hand, block a throw, move between children.",
          "Stay calm and use few words. “Stop. Hands down.” is easier to follow than a long explanation.",
          "Tell your child what to do, not only what not to do: “Walk next to me” works better than “Don’t run”.",
          "Name the feeling: “You really wanted that truck. You felt mad.” This helps your child connect feelings with words.",
          "Offer a better choice: “You can ask for a turn, or choose another truck.”",
          "Repair together when everyone is calm: help your child give the toy back, check on a friend or fix what was broken.",
        ],
      },
      {
        h2: "How to prevent impulsive moments",
        list: [
          "Keep routines predictable, and use a visual schedule so your child knows what comes next.",
          "Prepare before hard situations: “At the store we hold the cart. If you want something, point to it and tell me.”",
          "Make rules short, clear and visual, and keep only a few at a time.",
          "Remove temptation where you can: keep breakable or unsafe things out of reach.",
          "Build in movement breaks, especially before tasks that need sitting still.",
          "Protect sleep, regular meals and outdoor play.",
          "Catch your child doing it right: “You waited for your turn. That was hard, and you did it!”",
        ],
      },
      {
        h2: "Teach the skill: stop, think, do",
        paras: [
          "Self-control is learned, and it can be practiced like any other skill. A simple traffic light idea works for many children: red means stop (freeze your body), yellow means think (what are my choices?), green means do (choose the best one). Practice it when your child is calm, put a traffic light card on the wall and use the same words in real moments.",
          "Games are one of the best ways to practice. Red light, green light, freeze dance and Simon says all train the brain to stop on a signal. See our guide to impulse control activities for kids for more ideas.",
        ],
      },
      {
        h2: "What not to do",
        list: [
          "Do not use long lectures in the moment. Your child cannot take them in while upset.",
          "Avoid harsh punishment, shouting or shaming. They increase stress, and stress makes impulsivity worse.",
          "Do not label your child as “naughty” or “bad”. Describe the behavior, not the child.",
          "Do not expect skills your child cannot do yet. Match expectations to their age and needs.",
        ],
      },
      {
        h2: "When to ask for help",
        paras: [
          "Talk to your child’s doctor if impulsive behavior is much stronger than in other children of the same age, has lasted six months or more, happens at home and at school, puts your child or others in danger, or is affecting learning and friendships. A doctor can check for ADHD, autism, sleep problems, hearing difficulties or other causes, and may suggest parent training in behavior management, which helps many families.",
        ],
      },
    ],
    faqs: [
      ["What causes impulsive behavior in children?", "Mostly age: self-control develops slowly through childhood. ADHD, autism, language delays, tiredness, hunger, anxiety and overload can all make impulsivity stronger."],
      ["At what age do children develop impulse control?", "Impulse control develops gradually. Big improvements usually happen between ages 3 and 7, and the brain systems behind self-control keep maturing into early adulthood."],
      ["Is impulsive behavior a sign of ADHD?", "It can be, but not always. All young children are impulsive at times. ADHD is considered when impulsivity is much stronger than in other children of the same age, lasts at least six months and causes problems in more than one setting."],
      ["How do I discipline an impulsive child?", "Stay calm, keep everyone safe, use short instructions that say what to do, help your child repair any harm, and practice self-control skills when everyone is calm. Avoid harsh punishment and shaming."],
      ["What activities help with impulse control?", "Stop-and-go games such as red light, green light, freeze dance and Simon says, turn-taking board games and waiting practice with a visual timer all help children build self-control."],
    ],
    products: [
      { label: "Bloom Focus: attention and self-control games", href: "/apps/bloom-focus" },
      { label: "Token economy kits and visual routine printables", href: "/shop" },
    ],
    sources: [
      { label: "Harvard Center on the Developing Child: Executive function and self-regulation", href: "https://developingchild.harvard.edu/science/key-concepts/executive-function/" },
      { label: "CDC: Symptoms of ADHD", href: "https://www.cdc.gov/adhd/signs-symptoms/index.html" },
      { label: "CDC: Behavior therapy and parent training for ADHD", href: "https://www.cdc.gov/adhd/treatment/behavior-therapy.html" },
    ],
  },
  {
    slug: "impulse-control-activities-for-kids",
    title: "Impulse Control Activities for Kids: 14 Fun Games That Teach Self-Control",
    seoTitle: "Impulse Control Activities for Kids: 14 Fun Games",
    description: "Fun impulse control activities and self-control games for kids, from freeze dance to waiting challenges, with tips to adapt them for ADHD and autism.",
    keyword: "impulse control activities for kids",
    keywords: ["impulse control activities for kids", "self-control games for kids", "impulse control games", "activities to teach waiting", "self-regulation activities for kids", "impulse control activities for ADHD"],
    published: "2026-12-01", updated: "2026-12-01", readMinutes: 8, tag: "Self-control games",
    cover: { image: "/blog/self-control-games.webp", alt: "A young child tapping a matching shape in a learning game on a tablet", tint: "#ffffff", tint2: "#eef5dc", emoji: ["1f6a6", "23f1"] },
    intro: [
      "Telling a child to “stop and think” is easy. Doing it is hard, especially when they are excited, frustrated or full of energy. The good news is that self-control grows with practice, and the best practice is play.",
      "The games below train the same brain skills children need to wait, take turns and stop before they act. They need little or no equipment, work at home or in class, and can be adapted for children with ADHD, autism or speech and language needs.",
    ],
    sections: [
      {
        h2: "Why games build impulse control",
        paras: [
          "Every stop-and-go game asks a child to hold back a strong urge (keep running, keep dancing, grab the piece) and follow a rule instead. Practicing this when the stakes are low and the mood is happy makes it easier to use the same skill in real life.",
          "Games also give lots of quick, repeated chances to succeed, and children enjoy them, so they keep practicing. Start easy, make it harder slowly, and celebrate effort.",
        ],
      },
      {
        h2: "Movement games: stop on a signal",
        list: [
          "Red light, green light: children move on “green” and freeze on “red”. Add “yellow” for slow motion to make it harder.",
          "Freeze dance: dance when the music plays, freeze when it stops. Try funny freeze shapes to keep it fun.",
          "Simon says: follow instructions only when they start with “Simon says”. Go slowly at first, then speed up.",
          "Musical statues or musical cushions: move around, then find a cushion or freeze when the music stops. Skip elimination for younger children so no one sits out for long.",
          "Slow-motion race: the winner is the slowest person to reach the finish line without stopping. Children have to control every step.",
          "Drum and move: walk fast to a fast drum beat, slow to a slow beat, and stop when the drum stops.",
        ],
      },
      {
        h2: "Thinking games: do the opposite",
        list: [
          "Opposite game: when you say “head”, children touch their toes, and when you say “toes”, they touch their head. Switching against the habit is great brain training.",
          "Head, shoulders, knees and toes, mixed up: sing the song but touch the body parts in a different order.",
          "Mirror game: one person moves slowly and the other copies like a mirror. Take turns being the leader.",
          "Sound and silence: children make an animal sound when you raise a card and stay silent when you lower it.",
        ],
      },
      {
        h2: "Table games: waiting and turn-taking",
        list: [
          "Block-stacking tower games: slow, careful moves and waiting for your turn.",
          "Simple board games with dice: waiting for a turn, counting carefully and coping with losing.",
          "Pass the squeeze: sit in a circle holding hands and pass a gentle squeeze around without letting it skip anyone.",
          "Waiting challenge: put a small treat or toy on the table with a visual timer. If your child waits until the timer ends without touching it, they get it, plus one more. Start with very short times, such as 10 seconds, so they can succeed.",
        ],
      },
      {
        h2: "Practice self-control in everyday life",
        list: [
          "Use a visual timer for short waits: “When the red is gone, it’s your turn.”",
          "Use a first–then board: “First wait, then tablet.” It makes the reward visible and the wait feel shorter.",
          "Give waiting a job: hold the shopping list, count to 20, find five blue things in the waiting room.",
          "Use a token board for one self-control goal at a time, such as “hands to self at the park”.",
          "Practice a traffic light routine (stop, think, do) during calm moments, then use the same words in real situations.",
        ],
      },
      {
        h2: "Adapting games for ADHD, autism and language needs",
        list: [
          "Use a visual signal as well as a word: a red and green card, a hand up, or lights on and off.",
          "Show the game first with another adult or a sibling before your child plays.",
          "Keep rounds short, about 3 to 5 minutes, and stop while it is still fun.",
          "Use your child’s interests: trains stopping at stations, animals freezing when the lion roars.",
          "Accept non-verbal responses: pointing, signing or pressing a button on an AAC device all count.",
          "Watch for sensory overload: lower the volume, give space to move, and allow breaks.",
          "Avoid elimination rules that leave a child waiting on the side for a long time.",
        ],
      },
      {
        h2: "Tips for making progress",
        paras: [
          "Begin at a level where your child succeeds about 4 times out of 5. When the game feels easy, change one thing at a time: longer waits, faster switches, quieter signals or new rules. Praise specifically: “You froze straight away when the music stopped!”",
          "Link the game to real life: “Remember how you froze in freeze dance? Let’s freeze our feet at the road.” That is how practice in play becomes self-control in everyday moments.",
        ],
      },
    ],
    faqs: [
      ["What are good impulse control activities for kids?", "Red light, green light, freeze dance, Simon says, the opposite game, slow-motion races, turn-taking board games and short waiting challenges with a visual timer are all good choices."],
      ["How can I teach my child self-control?", "Practice in play first with stop-and-go games, then use the same words and visuals in daily life. Keep routines predictable, give clear instructions and praise every time your child waits or stops."],
      ["Do impulse control games help children with ADHD?", "They can be a helpful and fun way to practice self-control. They work best alongside other support, such as routines, visual aids and any treatment recommended by your child’s doctor."],
      ["At what age can children play self-control games?", "Simple games like freeze dance and red light, green light can start around age 3. Opposite games and longer waiting challenges suit children from about 5."],
      ["How long should impulse control activities last?", "Short and fun works best: about 3 to 10 minutes, a few times a week, stopping while your child is still enjoying it."],
    ],
    products: [
      { label: "Bloom Focus: adaptive attention and self-control games", href: "/apps/bloom-focus" },
      { label: "Token economy kits and first–then boards", href: "/shop" },
    ],
    sources: [
      { label: "Harvard Center on the Developing Child: Activities to practice executive function skills", href: "https://developingchild.harvard.edu/resources/activities-guide-enhancing-and-practicing-executive-function-skills-with-children-from-infancy-to-adolescence/" },
      { label: "CDC: Behavior therapy and parent training for ADHD", href: "https://www.cdc.gov/adhd/treatment/behavior-therapy.html" },
    ],
  },
  {
    slug: "how-to-improve-attention-span-in-kids",
    title: "How to Improve Attention Span in Kids: 15 Practical Ways to Build Focus",
    seoTitle: "How to Improve Attention Span in Kids: 15 Ways",
    description: "Simple, practical ways to improve your child’s attention span and concentration at home and school, with focus games, routines and tips for ADHD and autism.",
    keyword: "how to improve attention span in kids",
    keywords: ["how to improve attention span in kids", "how to increase concentration in a child", "how to help a child focus", "focus activities for kids", "concentration games for kids", "attention span activities"],
    published: "2026-12-11", updated: "2026-12-11", readMinutes: 10, tag: "Focus & attention",
    cover: { image: "/blog/focus-and-attention.webp", alt: "A confused child struggling with homework next to the same child smiling with a light-bulb idea", fit: "contain", fill: "#ffffff", tint: "#ffffff", tint2: "#e6f0ff", emoji: ["1f9e0", "2728"] },
    intro: [
      "“He can watch cartoons for an hour, but he can’t sit through five minutes of homework.” If that sounds familiar, you are not alone. A short attention span is one of the most common worries parents and teachers have, and in a busy, noisy, screen-filled world, it can feel like it is getting harder for children to focus.",
      "The good news is that attention is a skill, and like any skill it grows with the right practice and the right conditions. This guide gives you 15 practical ways to help your child focus longer, from small changes at home to fun concentration games, plus tips for children with ADHD, autism or learning differences.",
    ],
    sections: [
      {
        h2: "What is attention span, really?",
        paras: [
          "Attention span is how long a child can stay focused on one task before their mind or body moves on. It is not a single fixed number. Every child focuses for much longer on something they love (dinosaurs, building blocks, a favorite show) than on something hard or boring (handwriting, chores, sitting at the dinner table).",
          "Attention also has different parts: sustained attention (keeping focus over time), selective attention (ignoring distractions) and shifting attention (moving from one thing to the next). A child may be strong in one and still developing in another. If you are not sure what is normal for your child’s age, see our guide to attention span by age.",
        ],
      },
      {
        h2: "Set up a focus-friendly space",
        list: [
          "1. Clear the clutter. Keep only what is needed for the task on the table. Toys, tablets and snacks in view pull attention away.",
          "2. Reduce background noise. Turn off the TV and keep the space as quiet as your home allows. Some children focus better with soft, steady background sound; notice what works for yours.",
          "3. Use the same place for focused work. A regular homework spot tells the brain “this is where we concentrate”.",
          "4. Check comfort. A chair where feet touch the floor (or a footstool), good light and a comfortable temperature remove small distractions that add up.",
        ],
      },
      {
        h2: "Build focus into daily routines",
        list: [
          "5. Protect sleep. Tired brains cannot focus. Preschoolers generally need 10 to 13 hours in 24 hours (including naps), and school-age children 9 to 12 hours.",
          "6. Feed the brain regularly. A breakfast with protein and fiber, regular snacks and enough water help children stay steady through the morning.",
          "7. Move before you focus. Ten minutes of running, jumping or dancing before homework can make sitting still much easier. Outdoor play every day helps too.",
          "8. Keep a predictable routine. When a child knows what comes next, less attention is spent wondering and worrying. A visual schedule can help.",
        ],
      },
      {
        h2: "Change how you give tasks",
        list: [
          "9. Get attention first. Say your child’s name, get down to their level and make sure they are with you before you speak.",
          "10. Give one step at a time. “Put on your shoes” works better than a list of five things. Ask your child to repeat it back.",
          "11. Break big tasks into small chunks. Five math problems, then a short break, then five more. Show the chunks visually, such as by folding the worksheet.",
          "12. Use a timer for short focus bursts. Start with a time your child can manage (even 3 to 5 minutes), followed by a short movement break. Slowly add a minute at a time.",
        ],
      },
      {
        h2: "Play concentration games",
        paras: [
          "13. Practice focus through play. Games train attention in a way children enjoy, so they keep practicing without feeling tested. Ten minutes a day is plenty.",
        ],
        list: [
          "Memory card game: turn over pairs and remember where each picture is.",
          "I spy and spot the difference: careful looking and noticing details.",
          "Odd one out puzzles: compare pictures and find the one that does not belong.",
          "Jigsaw puzzles, mazes and dot-to-dots: longer, quiet focus with a clear finish.",
          "Simon says and freeze dance: listening carefully and stopping on a signal.",
          "Listening walk: go outside and count how many different sounds you can hear.",
          "Building with blocks or construction toys from a picture: following a plan step by step.",
          "Reading aloud together and asking “What do you think happens next?”",
        ],
      },
      {
        h2: "Be thoughtful about screens",
        paras: [
          "14. Choose screen time carefully. Fast-paced videos with constant scene changes are designed to grab attention, which is different from a child building their own ability to focus. The American Academy of Pediatrics recommends avoiding screen media other than video chatting for children under 18 to 24 months, and about one hour a day of high-quality content for children aged 2 to 5, ideally watched together.",
          "You do not need to remove screens completely. Choose slower, calmer programs and learning apps, set clear limits, keep screens out of bedrooms and switch them off at least an hour before bed. Make sure there is plenty of time for play that is not on a screen.",
        ],
      },
      {
        h2: "Praise focus, not just results",
        paras: [
          "15. Notice and name the effort. “You kept working on that puzzle even when it was tricky. That’s great focus!” Specific praise tells your child exactly what to do again. A token board can help younger children see their focus growing, one token for each short burst of work.",
        ],
      },
      {
        h2: "Tips for children with ADHD, autism or learning differences",
        list: [
          "Allow movement while working: a wobble cushion, standing desk, fidget toy or resistance band on the chair legs.",
          "Use visual supports: a first–then board, a picture checklist or a visual timer that shows time passing.",
          "Start with your child’s interests: counting trains, reading about animals, writing about a favorite game.",
          "Make breaks part of the plan rather than a reward that can be lost.",
          "Reduce sensory overload: noise-reducing headphones, softer lighting, a quiet corner.",
          "Work with your child’s school on accommodations such as extra time, seating near the teacher or shorter assignments.",
        ],
      },
      {
        h2: "When to talk to a professional",
        paras: [
          "Speak to your child’s doctor or teacher if your child’s attention is much shorter than other children the same age, the difficulty shows up in several places (home, school, activities), it is affecting learning or friendships, or it has lasted six months or more. A short attention span can have many causes, including ADHD, hearing or vision problems, sleep issues, anxiety, learning difficulties or simply age. A professional can help find the reason and the right support.",
        ],
      },
    ],
    faqs: [
      ["How can I improve my child’s attention span?", "Make sure they sleep and eat well, move before focused tasks, work in a calm space, break tasks into short chunks with breaks, play concentration games and praise their effort. Increase focus time slowly."],
      ["What games improve concentration in kids?", "Memory card games, I spy, spot the difference, odd one out puzzles, jigsaw puzzles, mazes, Simon says, freeze dance and building from a picture are all great concentration games."],
      ["Why can my child focus on screens but not homework?", "Fast-moving videos and games constantly grab attention for the child, so little effort is needed. Homework requires the child to hold their own focus on something harder, which is a different and more demanding skill."],
      ["Does screen time affect attention span?", "Heavy use of fast-paced screen media has been linked with attention difficulties in some studies. Choosing calmer content, setting limits and making time for play, reading and outdoor activity is a sensible approach."],
      ["Is a short attention span a sign of ADHD?", "Not on its own. All young children have short attention spans. ADHD is considered when attention problems are much greater than expected for the child’s age, last at least six months and cause difficulties in more than one setting."],
    ],
    products: [
      { label: "Bloom Focus: adaptive attention training games", href: "/apps/bloom-focus" },
      { label: "Odd One Out Level 1: Colours e-book", href: "/shop/odd-one-out-level-1-ebook" },
    ],
    sources: [
      { label: "Harvard Center on the Developing Child: Executive function and self-regulation", href: "https://developingchild.harvard.edu/science/key-concepts/executive-function/" },
      { label: "HealthyChildren.org: Family media plan", href: "https://www.healthychildren.org/English/fmp/Pages/MediaPlan.aspx" },
      { label: "HealthyChildren.org: How many hours of sleep does your child need?", href: "https://www.healthychildren.org/English/healthy-living/sleep/Pages/healthy-sleep-habits-how-many-hours-does-your-child-need.aspx" },
    ],
  },
  {
    slug: "attention-span-by-age",
    title: "Attention Span by Age: How Long Should a Child Be Able to Focus?",
    seoTitle: "Attention Span by Age: How Long Can a Child Focus?",
    description: "A simple guide to normal attention span by age from toddlers to teens, what affects focus, the goldfish myth, and signs it may be time to ask for help.",
    keyword: "attention span by age",
    keywords: ["attention span by age", "normal attention span for a 3 year old", "attention span of a 5 year old", "average attention span of a child", "child attention span chart", "short attention span in a child"],
    published: "2026-11-23", updated: "2026-11-23", readMinutes: 8, tag: "Child development",
    cover: { image: "/blog/child-development-stages.webp", alt: "Child development stages from newborn to infant, toddler, preschooler and early school-age", fit: "contain", fill: "#ffffff", tint: "#ffffff", tint2: "#fff0e6", emoji: ["23f1", "1f4ca"] },
    intro: [
      "Is it normal that my 3-year-old only plays with one toy for a few minutes? Should my 6-year-old be able to sit through a whole lesson? Parents ask these questions all the time, often after a comment from a teacher or a comparison with another child.",
      "This guide gives you a simple, realistic picture of attention span at each age, explains why your child focuses longer on some things than others, clears up a popular myth, and shows the signs that it may be worth talking to a professional.",
    ],
    sections: [
      {
        h2: "A simple rule of thumb",
        paras: [
          "A common rule of thumb used by teachers and child development professionals is that a child can focus on a task an adult has chosen for roughly 2 to 3 minutes for every year of age, up to a point. So a 4-year-old might manage around 8 to 12 minutes, and a 6-year-old around 12 to 18 minutes.",
          "This is a rough guide, not a scientific rule or a test. Attention changes with the task, the time of day, how tired or hungry a child is, and how interesting the activity feels. Use it to set realistic expectations, not to judge your child.",
        ],
      },
      {
        h2: "Typical attention span by age",
        list: [
          "Age 1: a few seconds to a couple of minutes on one toy. Attention jumps quickly from one thing to the next, which is completely normal.",
          "Age 2: around 4 to 6 minutes on an activity, longer if an adult is playing too.",
          "Age 3: around 6 to 8 minutes. Children start to finish short activities, like a simple puzzle.",
          "Age 4: around 8 to 12 minutes. Can usually listen to a short story and take part in a short group activity.",
          "Age 5: around 10 to 15 minutes. Ready for short, structured learning activities.",
          "Ages 6 to 7: around 12 to 20 minutes on a classroom task, with breaks between.",
          "Ages 8 to 10: around 16 to 30 minutes, especially on tasks with a clear goal.",
          "Ages 11 to 14: around 20 to 40 minutes. Teens can focus longer, but still benefit from breaks in long study sessions.",
        ],
        after: [
          "These are approximate ranges for focus on adult-chosen tasks. Most children focus much longer on activities they love. Children develop at different rates, so being a little above or below these numbers is common.",
        ],
      },
      {
        h2: "Why your child can focus for hours on some things",
        paras: [
          "A child who cannot sit for 10 minutes of homework may build with blocks for an hour or watch videos for even longer. This is normal. When something is interesting and rewarding, the brain keeps attention easily. When a task is hard, boring or chosen by someone else, the child has to use effort to stay focused, and that effort runs out faster.",
          "Screens are a special case. Fast videos and games change constantly to hold attention for the viewer, so long screen time does not show that a child has a long attention span. The useful question is how long your child can focus on everyday tasks that need effort.",
        ],
      },
      {
        h2: "The goldfish myth",
        paras: [
          "You may have read that humans now have a shorter attention span than a goldfish, at 8 seconds. This claim has been widely shared online, but researchers have found no good scientific evidence behind it. Attention depends on the task and the situation, and it cannot be summed up in one number.",
          "What is true is that many children today are surrounded by constant, quick-changing entertainment. Practicing slower, longer activities, such as reading, building, drawing and outdoor play, helps children strengthen their ability to focus.",
        ],
      },
      {
        h2: "What affects a child’s attention span",
        list: [
          "Interest: children focus longer on things they enjoy.",
          "Sleep: even one late night can make focus harder the next day.",
          "Hunger and thirst: a hungry child is a distracted child.",
          "Environment: noise, clutter and screens nearby pull attention away.",
          "Emotions: worry, excitement or upset leave less energy for focus.",
          "Difficulty: tasks that are too hard or too easy both lose attention.",
          "Development and health: ADHD, autism, hearing or vision problems, learning difficulties and anxiety can all affect attention.",
        ],
      },
      {
        h2: "How to stretch attention span gradually",
        list: [
          "Start where your child is. If they focus for 4 minutes, plan 4-minute work bursts, not 15.",
          "Add a little at a time: one more minute, or one more page, once the current length feels easy.",
          "Use a visual timer so your child can see how long is left.",
          "Follow focus with movement or a short break.",
          "Make activities hands-on and connected to your child’s interests.",
          "Play concentration games such as memory cards, puzzles and spot the difference.",
        ],
      },
      {
        h2: "Signs it may be time to ask for help",
        paras: [
          "Talk to your child’s doctor or teacher if your child’s attention is clearly much shorter than other children their age, if the difficulty happens at home, at school and in activities, if it has lasted six months or more, or if it is affecting learning, safety or friendships. Also speak up if your child seems not to hear you, squints often, or has trouble sleeping. A professional can look at the whole picture, including hearing, vision, sleep, development and conditions such as ADHD.",
        ],
      },
    ],
    faqs: [
      ["What is the normal attention span for a child?", "A common rule of thumb is about 2 to 3 minutes per year of age on an adult-chosen task. For example, a 4-year-old might focus for around 8 to 12 minutes, and longer on activities they love."],
      ["What is the attention span of a 3-year-old?", "Around 6 to 8 minutes on an activity chosen by an adult is typical, often more on a favorite activity or with an adult playing along."],
      ["What is the attention span of a 5-year-old?", "Around 10 to 15 minutes on a structured activity is typical, with breaks between activities."],
      ["Is it true that humans have a shorter attention span than a goldfish?", "No. The popular 8-second claim has no good scientific basis. Attention varies with the task and situation and cannot be summed up in one number."],
      ["When should I worry about my child’s short attention span?", "Ask for advice if your child’s attention is much shorter than other children the same age, the problem appears in several settings, has lasted six months or more, or is affecting learning or friendships."],
    ],
    products: [
      { label: "Bloom Focus: attention training games", href: "/apps/bloom-focus" },
      { label: "Odd One Out e-books and printables, Levels 1–6", href: "/shop" },
    ],
    sources: [
      { label: "CDC: Developmental milestones", href: "https://www.cdc.gov/act-early/milestones/" },
      { label: "Harvard Center on the Developing Child: Executive function and self-regulation", href: "https://developingchild.harvard.edu/science/key-concepts/executive-function/" },
      { label: "HealthyChildren.org: Family media plan", href: "https://www.healthychildren.org/English/fmp/Pages/MediaPlan.aspx" },
    ],
  },
  {
    slug: "occupational-therapy-for-kids",
    title: "Occupational Therapy for Kids: What It Is, Signs Your Child May Benefit and What to Expect",
    seoTitle: "Occupational Therapy for Kids: Signs and What to Expect",
    description: "What pediatric occupational therapy is, the skills it helps with, signs a child may benefit, what happens in sessions and how to get an OT evaluation.",
    keyword: "occupational therapy for kids",
    keywords: ["occupational therapy for kids", "pediatric occupational therapy", "what is occupational therapy for children", "signs your child needs occupational therapy", "occupational therapy for autism", "OT evaluation for child"],
    published: "2026-11-28", updated: "2026-11-28", readMinutes: 10, tag: "Occupational therapy",
    cover: { image: "/blog/what-is-occupational-therapy.png", alt: "What is occupational therapy: children brushing teeth, reading with an adult and getting dressed", fit: "contain", fill: "#ffffff", tint: "#ffffff", tint2: "#e3f1e6", emoji: ["270b", "1f9e9"] },
    intro: [
      "Your child’s teacher mentions that their pencil grip is unusual. Buttons and zippers still end in tears. They hate having their hair brushed, trip often, or cannot sit still long enough to eat a meal. Then someone suggests occupational therapy, and you wonder: isn’t that for jobs?",
      "For children, occupational therapy (OT) is about the “jobs” of childhood: playing, learning, taking care of themselves and joining in with family and school life. This guide explains what pediatric OT is, which skills it helps with, signs that a child may benefit, what happens in sessions and how to get started.",
    ],
    sections: [
      {
        h2: "What is pediatric occupational therapy?",
        paras: [
          "Occupational therapy helps people take part in the everyday activities that matter to them. For a child, those activities include playing, getting dressed, eating, using the toilet, drawing and writing, managing feelings, and joining in at school and with friends.",
          "A pediatric occupational therapist looks at what makes these activities hard for a particular child (for example hand strength, coordination, sensory differences or attention) and then builds the skills, changes the task, or adapts the environment so the child can do more on their own.",
        ],
      },
      {
        h2: "Which skills does OT help with?",
        list: [
          "Fine motor skills: using hands and fingers for grasping, pencil grip, cutting with scissors, building, buttons and zippers.",
          "Gross motor and coordination: balance, posture, core strength, catching and throwing, and planning new movements (motor planning).",
          "Visual-motor skills: coordinating eyes and hands, copying shapes and letters, handwriting.",
          "Self-care: dressing, eating with utensils, brushing teeth, toileting and other daily routines.",
          "Sensory processing: responding comfortably to sounds, textures, movement and touch.",
          "Self-regulation: managing energy levels, emotions and transitions so the child can focus and join in.",
          "Play and social participation: taking turns, playing with others and enjoying age-appropriate play.",
        ],
      },
      {
        h2: "Signs your child may benefit from occupational therapy",
        list: [
          "Has difficulty holding a crayon or pencil, or tires quickly when drawing or writing.",
          "Struggles with buttons, zippers, shoelaces, scissors or utensils compared with other children the same age.",
          "Handwriting is very hard to read, very slow or painful.",
          "Seems clumsy, trips or bumps into things often, or avoids climbing and ball games.",
          "Is very sensitive to clothing tags, textures, haircuts, noise or messy hands, or constantly seeks movement, crashing or touch.",
          "Finds it hard to sit upright at a table, slumps or leans on everything.",
          "Has strong reactions during daily routines such as dressing, bathing or tooth brushing.",
          "Has a very limited range of foods because of textures.",
          "Has difficulty calming down, moving between activities or staying regulated during the day.",
        ],
        after: [
          "Many children show one or two of these now and then. It is worth asking about OT when difficulties are ongoing, clearly behind other children of the same age, or getting in the way of play, learning or family life.",
        ],
      },
      {
        h2: "Occupational therapy for autistic children and children with ADHD",
        paras: [
          "Occupational therapists often work with autistic children and children with ADHD, developmental delays, cerebral palsy, Down syndrome, dyspraxia (developmental coordination disorder) and other needs. A child does not need a diagnosis to benefit from OT.",
          "For autistic children, OT often focuses on sensory needs, daily living skills, motor skills and self-regulation, with goals chosen around what matters to the child and family. Good therapy respects the child’s sensory preferences and ways of regulating, such as stimming, rather than trying to make them look less autistic. Approaches vary in how much research supports them, so ask your therapist what they will use, why, and how progress will be measured.",
        ],
      },
      {
        h2: "What happens in an OT evaluation?",
        list: [
          "A parent interview about your child’s history, daily routines, strengths and your main concerns.",
          "Observation of your child playing, moving and doing tasks such as drawing, cutting or dressing.",
          "Standardized tests that compare your child’s motor or sensory skills with children of the same age.",
          "Questionnaires about sensory responses and daily living skills, sometimes completed by teachers too.",
          "A written report with results, recommendations and suggested goals.",
        ],
      },
      {
        h2: "What does an OT session look like?",
        paras: [
          "To a child, OT usually looks like play. A session might include swinging or climbing to work on balance and body awareness, picking up small items with tweezers to build finger strength, an obstacle course to practice motor planning, or practicing buttons on a fun dress-up game. The therapist chooses each activity carefully to build specific skills while keeping the child motivated.",
          "Sessions often last 30 to 60 minutes, and good therapists share simple activities for home, because short daily practice makes a big difference. Ask the therapist to show you the activities, not just tell you about them.",
        ],
      },
      {
        h2: "OT vs physical therapy vs speech therapy",
        list: [
          "Occupational therapy (OT): everyday activities such as fine motor skills, self-care, handwriting, sensory processing and regulation.",
          "Physical therapy (PT): big movements such as walking, running, jumping, strength, balance and mobility.",
          "Speech-language therapy (SLT/SLP): communication, language, speech sounds, social communication and swallowing.",
        ],
        after: [
          "These areas overlap, and many children see more than one therapist. When the team shares goals and progress, the child gets more consistent support.",
        ],
      },
      {
        h2: "How to get occupational therapy for your child",
        list: [
          "Talk to your child’s doctor about your concerns and ask about an OT referral. Some insurance plans need one.",
          "For children under three in the U.S., contact your state’s early intervention program, which can evaluate and provide services.",
          "For school-age children, ask the school for an evaluation. OT can be provided as a related service in an IEP, or through a 504 plan, when it helps the child learn and take part at school.",
          "You can also contact private pediatric OT clinics directly. Ask about experience with your child’s needs, waiting times and costs.",
        ],
      },
    ],
    faqs: [
      ["What does occupational therapy do for kids?", "It helps children take part in everyday activities such as play, self-care and school tasks, by building skills like fine motor control, coordination, sensory processing and self-regulation."],
      ["How do I know if my child needs occupational therapy?", "Ongoing difficulty with pencil grip, scissors, buttons, handwriting, coordination, sensory sensitivities, daily routines or calming down, especially when it is clearly behind other children of the same age, is a good reason to ask for an OT evaluation."],
      ["Is occupational therapy good for autism?", "Many autistic children benefit from OT for sensory needs, daily living skills, motor skills and self-regulation. Goals should be chosen with the family and respect the child’s sensory preferences."],
      ["What is the difference between OT and physical therapy?", "OT focuses on everyday activities, fine motor skills, self-care and sensory processing. Physical therapy focuses on big movements such as walking, strength, balance and mobility."],
      ["How long does a child need occupational therapy?", "It depends on the child’s goals and needs. Some children attend for a few months, others longer. The therapist should review progress regularly and update goals."],
    ],
    products: [
      { label: "Nexia Bridge: one shared plan for parents, therapists and teachers", href: "/apps/nexia-bridge" },
      { label: "Hands-on learning printables", href: "/shop" },
    ],
    sources: [
      { label: "AOTA: What is occupational therapy?", href: "https://www.aota.org/about/what-is-ot" },
      { label: "CDC: Developmental milestones", href: "https://www.cdc.gov/act-early/milestones/" },
      { label: "U.S. Department of Education: Individuals with Disabilities Education Act (IDEA)", href: "https://sites.ed.gov/idea/" },
    ],
  },
  {
    slug: "occupational-therapy-activities-at-home",
    title: "Occupational Therapy Activities at Home: 25 Easy Ideas for Fine Motor, Sensory and Daily Skills",
    seoTitle: "Occupational Therapy Activities at Home: 25 Ideas",
    description: "Easy occupational therapy activities you can do at home with everyday items: fine motor, hand strength, gross motor, sensory and self-care ideas for kids.",
    keyword: "occupational therapy activities at home",
    keywords: ["occupational therapy activities at home", "fine motor activities for kids", "OT activities for kids", "hand strengthening activities for kids", "heavy work activities for kids", "occupational therapy activities for autism"],
    published: "2026-12-09", updated: "2026-12-09", readMinutes: 9, tag: "OT activities at home",
    cover: { image: "/blog/ot-activities-at-home.jpg", alt: "OT activities for autistic kids at home: sensory bins, weighted blanket, swinging, wall push-ups, bubbles, sensory bottles, playdough, stickers, bead threading and cutting shapes", fit: "contain", fill: "#fbf7f1", tint: "#fbf7f1", tint2: "#ffe9c7", emoji: ["1f9f8", "2705"] },
    intro: [
      "Occupational therapists often say the most important therapy happens between sessions. A few minutes of the right kind of play every day helps children build stronger hands, steadier bodies and more independence, and most of it can be done with things you already have at home.",
      "Here are 25 easy, fun occupational therapy activities you can do at home, grouped by the skills they build. They suit many children, including autistic children and children with ADHD or developmental delays. If your child has an occupational therapist, ask which ones fit their goals best.",
    ],
    sections: [
      {
        h2: "Before you start: 4 simple rules",
        list: [
          "Keep it short and fun: 5 to 15 minutes is plenty. Stop while your child is still enjoying it.",
          "Follow your child’s interests: use favorite colors, characters, animals or vehicles.",
          "Supervise small items: beads, beans and pom-poms are choking hazards for children who still mouth objects.",
          "Make it just a little bit challenging: easy enough to succeed, hard enough to grow.",
        ],
      },
      {
        h2: "Fine motor and hand strength activities",
        list: [
          "1. Playdough power: squeeze, roll snakes, pinch tiny balls and hide beads inside for your child to dig out.",
          "2. Tong and tweezer transfer: move pom-poms, cotton balls or cereal from one bowl to another using kitchen tongs or tweezers.",
          "3. Clothespin game: clip clothespins around the edge of a paper plate or card. Great for the pincer grip.",
          "4. Threading: thread big beads, pasta tubes or cereal rings onto a shoelace or pipe cleaner.",
          "5. Coins in a piggy bank: pick up coins one at a time and push them through the slot (with close supervision).",
          "6. Tear and stick collage: tear paper into small pieces and glue them onto a picture.",
          "7. Stickers: peeling stickers off a sheet takes careful finger control. Make a sticker picture or a sticker line to follow.",
          "8. Spray bottle play: water plants or “clean” outdoor toys with a small spray bottle to strengthen the hand.",
        ],
      },
      {
        h2: "Pre-writing and visual-motor activities",
        list: [
          "9. Draw on a vertical surface: tape paper to a wall, easel or window. Working upright builds wrist and shoulder stability for writing.",
          "10. Rainbow tracing: trace over a large shape or letter several times with different colored crayons.",
          "11. Mazes and dot-to-dots: follow a path carefully from start to finish.",
          "12. Copy my tower: build a small block structure and ask your child to copy it.",
          "13. Scissors practice: start by snipping strips of paper, then cut along thick straight lines, then curves.",
          "14. Writing in a tray: draw shapes and letters with a finger in a tray of salt, sand or shaving foam.",
        ],
      },
      {
        h2: "Gross motor and core strength activities",
        list: [
          "15. Animal walks: bear walk, crab walk, frog jumps and snake slides across the room.",
          "16. Obstacle course: over cushions, under a table, through a tunnel, around a chair. Let your child design the next one.",
          "17. Balloon volleyball: keep a balloon in the air with hands, then with a paper plate paddle.",
          "18. Tape line balance: walk forward, backward and sideways along a line of tape on the floor.",
          "19. Wheelbarrow walk: hold your child’s legs while they walk on their hands. Start with a few steps.",
          "20. Ball games: roll, throw, catch, kick and bounce balls of different sizes.",
        ],
      },
      {
        h2: "Sensory and calming activities (heavy work)",
        paras: [
          "“Heavy work” means activities that push, pull, lift or carry. Many children find them calming and organizing, especially before tasks that need focus or after a busy day.",
        ],
        list: [
          "21. Carry and push: carry a laundry basket, push a box of books across the floor, or help move cushions.",
          "22. Wall push-ups: push against the wall with both hands for a count of ten.",
          "23. Sensory bin: hide small toys in dry rice, pasta or beans and find them with hands or a scoop. Offer a spoon if your child prefers not to touch.",
        ],
      },
      {
        h2: "Self-care and daily living skills",
        list: [
          "24. Dress-up practice: practice buttons, zippers and snaps on a big, loose dress-up shirt or on a doll, which is easier than on their own body.",
          "25. Kitchen helper: pour water from a small jug, spread butter, stir, peel a banana or tear lettuce. Real jobs build real skills and confidence.",
        ],
      },
      {
        h2: "Adapting activities for autistic children and children with ADHD",
        list: [
          "Show the steps with pictures, or demonstrate first.",
          "Use a first–then board: “First tweezers game, then bubbles.”",
          "Give a clear finish: a set number of items, a visual timer or an empty bowl.",
          "Respect sensory preferences: offer tools, gloves or a choice of materials for children who dislike messy textures.",
          "Add movement breaks for children who need to move, and calm, heavy work before seated tasks.",
        ],
      },
      {
        h2: "When to see an occupational therapist",
        paras: [
          "Home activities are great for everyday practice, but they do not replace an evaluation. If your child has ongoing difficulty with hand skills, coordination, self-care, sensory sensitivities or calming down, or if they are clearly behind other children the same age, ask your child’s doctor or school about an occupational therapy evaluation.",
        ],
      },
    ],
    faqs: [
      ["What are good occupational therapy activities to do at home?", "Playdough, tweezer games, clothespins, threading beads, drawing on a vertical surface, scissors practice, animal walks, obstacle courses, heavy work such as carrying and pushing, and dress-up practice for buttons and zippers."],
      ["How can I improve my child’s fine motor skills at home?", "Daily, short play with playdough, tongs and tweezers, stickers, threading, tearing paper, coins in a piggy bank and drawing on an easel builds hand strength and finger control."],
      ["What is heavy work for kids?", "Heavy work means activities that push, pull, lift or carry, such as carrying a laundry basket, wall push-ups or pushing a box. Many children find it calming and organizing."],
      ["How often should we do OT activities at home?", "Short and often works best: around 10 to 15 minutes most days, built into play and daily routines."],
      ["Can I do occupational therapy at home without a therapist?", "You can do many OT-style activities at home to support development, but they do not replace a professional evaluation and plan if your child has ongoing difficulties."],
    ],
    products: [
      { label: "Hands-on learning printables and activities", href: "/shop" },
      { label: "Odd One Out Level 1: Colours e-book", href: "/shop/odd-one-out-level-1-ebook" },
    ],
    sources: [
      { label: "AOTA: What is occupational therapy?", href: "https://www.aota.org/about/what-is-ot" },
      { label: "CDC: Developmental milestones", href: "https://www.cdc.gov/act-early/milestones/" },
    ],
  },
  {
    slug: "speech-delay-in-toddlers",
    title: "Speech Delay in Toddlers: Signs, Causes and When to Get Help",
    seoTitle: "Speech Delay in Toddlers: Signs, Causes, Next Steps",
    description: "Speech and language milestones from 12 months to 5 years, signs of speech delay, common causes, late talkers and when to ask for a speech therapy evaluation.",
    keyword: "speech delay in toddlers",
    keywords: ["speech delay in toddlers", "signs of speech delay", "2 year old not talking", "late talker", "speech and language milestones", "when to see a speech therapist"],
    published: "2026-12-08", updated: "2026-12-08", readMinutes: 10, tag: "Speech delay",
    cover: { image: "/blog/speech-delay-toddlers.webp", alt: "A speech therapist showing a cat picture while a young child practices saying c-c-cat", tint: "#fbf1e3", tint2: "#f1d9b8", emoji: ["1f5e3", "1f9d2"] },
    intro: [
      "Your friend’s toddler is chatting away in little sentences, and yours is still pointing and saying a handful of words. Relatives say “Boys talk late” or “Give it time”, but you have a nagging feeling. Speech delay is one of the most common developmental concerns parents raise, and it is always reasonable to ask questions.",
      "This guide explains the difference between speech and language, the milestones to look for from 12 months to 5 years, the common causes of speech delay, what “late talker” means and, most importantly, when to get help. Early support makes a real difference, and you do not need to wait and see.",
    ],
    sections: [
      {
        h2: "Speech delay or language delay? What is the difference?",
        list: [
          "Speech is how we make sounds and words: the movements of the lips, tongue and jaw. A child with a speech delay may know what they want to say but be hard to understand.",
          "Language is understanding and using words to share meaning: knowing words, putting them together and following what others say. A child with a language delay may say few words, use short sentences or have trouble understanding.",
        ],
        after: [
          "Many children have difficulties with both, and the two are often called “speech delay” together. A speech-language pathologist (SLP), also called a speech therapist, can tell you which areas need support.",
        ],
      },
      {
        h2: "Speech and language milestones by age",
        list: [
          "By 12 months: babbles with different sounds (“baba”, “dada”), responds to their name, waves bye-bye, understands “no” and may say a first word such as “mama”.",
          "By 18 months: tries to say three or more words besides “mama” or “dada”, points to show you something, follows a one-step direction given with a gesture.",
          "By 2 years: says at least two words together, such as “more milk”, points to things in a book when you ask, and uses more gestures than just waving and pointing.",
          "By 30 months: says about 50 words and uses two or more words together with an action word, such as “doggie run”. Names things in a book when you point and ask “What is this?”",
          "By 3 years: talks with you in a conversation using at least two back-and-forth exchanges, asks who, what, where or why questions, and says what action is happening in a picture.",
          "By 4 years: says sentences with four or more words, says some words from a song, story or nursery rhyme, and talks about at least one thing that happened during the day.",
          "By 5 years: tells a story with at least two events, answers simple questions about a book after hearing it, and keeps a conversation going with more than three back-and-forth exchanges.",
        ],
        after: [
          "These milestones are based on the CDC’s milestone checklists, which list skills that most children (75% or more) show by each age. If your child has not reached a milestone, it does not mean something is wrong, but it is a good reason to talk to your child’s doctor.",
        ],
      },
      {
        h2: "How clear should my toddler’s speech be?",
        paras: [
          "A rough guide often used by speech therapists is that strangers should understand about half of what a child says at age 2, about three quarters at age 3, and almost all of it by age 4, even if some sounds are still not perfect. Familiar adults usually understand more.",
          "Some sounds develop later than others. It is normal for a 3-year-old to say “wabbit” for rabbit or “fumb” for thumb. Sounds like r, th, l and s blends can take until age 5 to 7. If your child is much harder to understand than other children the same age, or is frustrated about not being understood, ask for a speech evaluation.",
        ],
      },
      {
        h2: "Red flags: when to get help without waiting",
        list: [
          "No babbling, pointing or waving by 12 months.",
          "No single words by 16 months.",
          "No two-word phrases (like “want juice”) by 24 months.",
          "Does not seem to understand simple words or follow simple directions.",
          "Does not respond to their name or to sounds.",
          "Mostly repeats words or phrases without using them to communicate.",
          "Loses words or skills they used to have, at any age. This needs prompt attention from your child’s doctor.",
        ],
      },
      {
        h2: "What is a late talker?",
        paras: [
          "“Late talker” is a term often used for toddlers around 18 to 30 months who understand language well, play and interact normally, but say fewer words than expected for their age. Many late talkers catch up by school age, but some do not, and no one can reliably predict which children will.",
          "That is why speech therapists recommend not to “wait and see”. Children who understand fewer words, use few gestures, rarely imitate, or have a family history of language difficulties are less likely to catch up on their own. An evaluation does no harm, and early support helps either way.",
        ],
      },
      {
        h2: "Common causes of speech delay",
        list: [
          "Hearing loss, including temporary hearing loss from fluid in the ears after repeated ear infections. A hearing test is always one of the first steps.",
          "Developmental language disorder: difficulty learning language that is not explained by another condition.",
          "Autism: autistic children may have delayed speech, use language differently, or communicate in other ways, such as AAC.",
          "Childhood apraxia of speech: difficulty planning the mouth movements for speech, even though the child knows what they want to say.",
          "Oral-motor or physical differences, such as tongue tie in some cases or cleft palate.",
          "Global developmental delay or intellectual disability, where several areas of development are affected.",
          "Sometimes no clear cause is found, and the child simply needs extra support.",
        ],
        after: [
          "Two common worries are not causes: learning more than one language does not cause speech or language delay, and a child is not delayed because of anything a loving parent did or did not do.",
        ],
      },
      {
        h2: "How to get a speech and language evaluation",
        list: [
          "Talk to your child’s doctor and ask for a hearing test and a referral to a speech-language pathologist.",
          "In the U.S., children under three can be evaluated free of charge through their state’s early intervention program. Parents can usually contact the program directly without a referral.",
          "Children aged 3 and older can be evaluated through the local public school district, even if they are not yet in school.",
          "You can also contact a private speech therapy clinic. Ask about experience with toddlers, waiting times and costs.",
        ],
      },
      {
        h2: "What happens in speech therapy for toddlers?",
        paras: [
          "Speech therapy for toddlers looks like play. The therapist uses toys, books, songs and everyday routines to give your child lots of chances to understand and use new words. A big part of therapy is coaching parents, because toddlers learn most from the people they spend the most time with.",
          "If your child is not yet talking, the therapist may also introduce gestures, signs, pictures or an AAC app. Research shows that AAC does not stop children from learning to talk, and often helps speech develop. You can start building language at home today, too: see our guide to speech therapy activities at home.",
        ],
      },
    ],
    faqs: [
      ["How do I know if my toddler has a speech delay?", "Compare your child’s skills with milestones such as two-word phrases by 24 months and about 50 words by 30 months. If your child is behind, hard to understand or not understanding simple words, ask your doctor about a speech evaluation."],
      ["Should I be worried if my 2-year-old is not talking?", "It is a good reason to ask for an evaluation. By 2 years, most children use at least two words together. A hearing test and a speech-language evaluation can find out what is going on."],
      ["Will my late talker catch up?", "Many late talkers catch up, but some do not, and it is hard to predict. Early evaluation and support help either way, so it is better not to wait and see."],
      ["Does learning two languages cause speech delay?", "No. Bilingual children reach language milestones within the same overall time frame. Keep speaking the languages you know best with your child."],
      ["Is speech delay a sign of autism?", "It can be one sign, but many children with speech delay are not autistic. Autism is considered when there are also differences in social communication and behavior. A professional can look at the whole picture."],
    ],
    products: [
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
      { label: "Angel Artic: five calm minutes of sound practice a day", href: "/apps/angel-artic" },
    ],
    sources: [
      { label: "CDC: Developmental milestones", href: "https://www.cdc.gov/act-early/milestones/" },
      { label: "ASHA: Speech and language development", href: "https://www.asha.org/public/speech/development/" },
      { label: "ASHA: Late blooming or language problem?", href: "https://www.asha.org/public/speech/development/late-blooming-or-language-problem/" },
    ],
  },
  {
    slug: "speech-therapy-activities-at-home",
    title: "Speech Therapy Activities at Home: 20 Fun Ideas to Get Your Child Talking",
    seoTitle: "Speech Therapy Activities at Home: 20 Fun Ideas",
    description: "Fun, easy speech therapy activities at home for toddlers and kids: language games, everyday routines, book ideas and speech sound practice that really work.",
    keyword: "speech therapy activities at home",
    keywords: ["speech therapy activities at home", "speech therapy for toddlers at home", "how to help my child talk", "language activities for toddlers", "articulation activities at home", "speech therapy games for kids"],
    published: "2026-12-06", updated: "2026-12-06", readMinutes: 10, tag: "Speech therapy at home",
    cover: { image: "/blog/speech-therapy-at-home.webp", alt: "A parent and child joining an online speech therapy session at home with a first-then card, a visual timer and a picture communication board", tint: "#fbecd2", tint2: "#f3d3a0", emoji: ["1f399", "1f388"] },
    intro: [
      "Your child spends far more time with you than with any therapist. That is great news, because everyday moments such as bath time, snack time and playing on the floor are the best speech therapy opportunities there are. You do not need special equipment or training, just a few simple techniques and a little practice.",
      "This guide shares 20 fun speech therapy activities you can do at home, from talking strategies you can use all day to games, books and speech sound practice. They work for toddlers and young children with speech delays, late talkers, autistic children and any child who is learning to communicate.",
    ],
    sections: [
      {
        h2: "Talking strategies you can use all day",
        list: [
          "1. Self-talk: describe what you are doing, in short sentences. “I’m washing the cup. Splash, splash! Cup is clean.”",
          "2. Parallel talk: describe what your child is doing. “You’re pushing the car. Fast car! Car crash!”",
          "3. Add one word: if your child says one word, you say two. Child: “Ball.” You: “Big ball!” or “Throw ball!”",
          "4. Pause and wait: after you say something, wait 5 to 10 seconds with an expectant look. Many children need more time to respond than adults give them.",
          "5. Offer choices: hold up two options and name them. “Apple or banana?” Accept a point, sound, sign or word as an answer, then model the word.",
          "6. Model, don’t correct: if your child says “tat”, say “Yes, a cat! A fluffy cat.” Do not ask them to repeat it. Hearing the correct word many times is what helps.",
        ],
      },
      {
        h2: "Play-based language games",
        list: [
          "7. Bubbles: bubbles are perfect for words like “more”, “pop”, “up”, “big” and “again”. Pause before blowing so your child has a reason to ask.",
          "8. Communication temptations: put a favorite toy in a clear container your child cannot open, or give them one shoe and keep the other. They need to communicate to get what they want.",
          "9. Mystery bag: put familiar objects in a bag. Take turns pulling one out and naming it, or describing it: “It’s soft. It says moo.”",
          "10. Pretend play: feed a teddy, make a pretend café, give a doll a bath. Pretend play builds vocabulary and longer sentences.",
          "11. Ready, set... go!: before rolling a ball or pushing a car down a ramp, say “Ready, set...” and wait for your child to say or sign “go”.",
          "12. Hide and seek with toys: hide a toy and look together. “Is it under the chair? No! Is it in the box? Yes!” Great for location words.",
        ],
      },
      {
        h2: "Books and songs",
        list: [
          "13. Share books, don’t just read them: point to pictures, name them, make animal sounds and let your child turn the pages. Follow their interest rather than reading every word.",
          "14. Fill in the gap: in familiar songs and rhymes, pause before the last word. “Twinkle, twinkle, little...” and wait for your child to fill it in.",
          "15. Action songs: songs with actions, such as “Wheels on the Bus” or “Head, Shoulders, Knees and Toes”, help children link words with movements and join in before they can say the words.",
        ],
      },
      {
        h2: "Activities for older children (ages 4 and up)",
        list: [
          "16. Describe and guess: “I’m thinking of something red that you eat.” Take turns describing and guessing. Builds vocabulary and longer sentences.",
          "17. Story sequencing: take photos while making a sandwich or planting a seed, then put them in order and tell the story: first, next, then, last.",
          "18. Following directions games: a treasure hunt or Simon says with two- or three-step directions, such as “Touch your nose, then jump”.",
        ],
      },
      {
        h2: "Speech sound practice",
        list: [
          "19. Sound of the week: choose one sound your child is learning, such as “f”. Find things that start with it around the house (fish, fork, fan), make a collage and say each word slowly and clearly together.",
          "20. Mirror and fishing games: practice sounds in front of a mirror so your child can see your mouth. Then play a game, such as “fishing” for picture cards with a paper clip and a magnet, saying each word as it is caught.",
        ],
        after: [
          "Keep speech sound practice short, 5 minutes is plenty, and fun. If your child has a speech therapist, ask which sounds and words to practice, because the order matters.",
        ],
      },
      {
        h2: "A note about blowing and mouth exercises",
        paras: [
          "You may see advice to practice blowing whistles, horns or straws, or to do tongue exercises, to improve speech. Research does not show that these non-speech mouth exercises improve speech sounds for most children. Practicing the actual sounds and words is what helps. Blowing bubbles is still a great game for language, just for different reasons.",
        ],
      },
      {
        h2: "Tips to make home practice work",
        list: [
          "Little and often: a few minutes many times a day beats one long session.",
          "Get face to face: sit or kneel at your child’s level so they can see your mouth and you can see their attempts.",
          "Turn off background TV: constant background noise and screens reduce how much adults and children talk to each other.",
          "Follow your child’s lead: talk about what they are interested in right now.",
          "Celebrate every attempt: a sound, a sign or a gesture is communication. Respond warmly to every attempt.",
          "Use your home language: speak to your child in the language you know best. Rich language in any language helps.",
          "Use AAC if needed: pictures, signs or an AAC app can give your child a voice now and support spoken words later.",
        ],
      },
      {
        h2: "When to see a speech therapist",
        paras: [
          "Home activities are powerful, but they work best alongside professional advice. If your child is behind on speech or language milestones, is hard to understand, is frustrated about communicating, or has lost words, ask your child’s doctor about a hearing test and a speech-language evaluation. See our guide to speech delay in toddlers for milestones and red flags.",
        ],
      },
    ],
    faqs: [
      ["How can I help my child with speech at home?", "Talk about what you and your child are doing, add one word to what they say, pause and wait for them to respond, offer choices, share books and songs, and play games like bubbles and ready, set, go. Model correct words instead of correcting."],
      ["What are good speech therapy activities for toddlers?", "Bubbles, communication temptations, pretend play, fill-in-the-gap songs, action songs, book sharing and hide and seek with toys are all excellent for toddlers."],
      ["How much speech practice should we do at home?", "Short and often works best: a few minutes, many times a day, built into routines like meals, bath time and play."],
      ["Should I make my child repeat words?", "It is better not to demand repetition. Model the word clearly and naturally several times, and celebrate any attempt your child makes."],
      ["Do blowing exercises help speech?", "Research does not show that non-speech mouth exercises like blowing whistles improve speech sounds for most children. Practicing real sounds and words is more effective."],
    ],
    products: [
      { label: "Angel Artic: speech sound practice for kids", href: "/apps/angel-artic" },
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
    ],
    sources: [
      { label: "ASHA: Activities to encourage speech and language development", href: "https://www.asha.org/public/speech/development/activities-to-encourage-speech-and-language-development/" },
      { label: "ASHA: Speech sound disorders", href: "https://www.asha.org/public/speech/disorders/speech-sound-disorders/" },
      { label: "CDC: Developmental milestones", href: "https://www.cdc.gov/act-early/milestones/" },
    ],
  },
  {
    slug: "emotional-regulation-activities-for-kids",
    title: "Emotional Regulation for Kids: 15 Activities to Manage Big Feelings",
    seoTitle: "Emotional Regulation Activities for Kids: 15 Ideas",
    description: "Fun emotional regulation activities for kids: naming feelings, calming breathing games, a calm-down corner and problem-solving, with tips for autism and ADHD.",
    keyword: "emotional regulation activities for kids",
    keywords: ["emotional regulation activities for kids", "self-regulation activities for kids", "how to help a child manage emotions", "calm down strategies for kids", "feelings activities for kids", "calm down corner"],
    published: "2026-12-11", updated: "2026-12-11", readMinutes: 9, tag: "Emotional regulation",
    cover: { image: "/blog/emotional-regulation.webp", alt: "A person holding a smiling mask in front of a sad face, surrounded by masks showing different emotions", tint: "#4a2433", tint2: "#7a3a4c", emoji: ["1f321", "1f60a"] },
    intro: [
      "Tears because the sandwich was cut the wrong way. A slammed door after losing a game. A child who goes silent and hides when the classroom gets loud. Big feelings are part of childhood, but some children find it much harder than others to calm their bodies and minds once those feelings arrive.",
      "Emotional regulation is the skill of noticing feelings and managing them in a healthy way. It is not about stopping feelings, but about riding the wave. This guide explains how the skill develops, then shares 15 practical activities you can use at home or school, with tips for autistic children and children with ADHD.",
    ],
    sections: [
      {
        h2: "What is emotional regulation?",
        paras: [
          "Emotional regulation means noticing what you feel, understanding it, and choosing what to do with it, such as taking a breath, asking for help or moving away from something overwhelming. Adults do this all day without thinking. Children are still learning.",
          "Young children first learn regulation through co-regulation: a calm adult who stays close, names the feeling and helps the child’s body settle. Over many years, children slowly take over these skills themselves. That is why staying calm yourself is the most powerful regulation tool you have.",
        ],
      },
      {
        h2: "Step 1: Name the feeling",
        list: [
          "1. Feelings chart: put a chart with faces for happy, sad, angry, worried, excited and calm on the fridge. Check in once or twice a day: “Point to how you feel.”",
          "2. Feelings thermometer: draw a thermometer from blue (calm) to red (exploding). Ask, “How hot is your feeling right now?” This helps children notice feelings before they peak.",
          "3. Emotion charades: take turns acting out a feeling with your face and body while others guess.",
          "4. Feelings in stories: when reading together, pause and ask, “How do you think she feels? How can you tell?”",
          "5. Body check: ask, “Where do you feel it in your body?” Hot face, tight fists, a fast heart or a funny tummy are clues to big feelings.",
        ],
      },
      {
        h2: "Step 2: Calm the body",
        list: [
          "6. Smell the flower, blow out the candle: breathe in slowly through the nose, then out slowly through the mouth. Repeat three times.",
          "7. Balloon breathing: put hands on the belly and breathe in to fill the balloon, then let the air out slowly.",
          "8. Five-finger breathing: trace up and down the fingers of one hand, breathing in on the way up and out on the way down.",
          "9. Heavy work: wall push-ups, carrying something heavy or squeezing playdough help many children feel calmer and more organized.",
          "10. Squeeze and release: squeeze fists, shoulders or toes tightly for five seconds, then let go and notice the difference.",
        ],
      },
      {
        h2: "Step 3: Create a calm space",
        list: [
          "11. Calm-down corner: a cozy spot with cushions, a blanket, soft toys, a feelings chart and a few calming items. It is a place to feel better, never a punishment.",
          "12. Calm box: a box with sensory tools your child likes, such as a fidget, a stress ball, headphones, a favorite book or a picture card of breathing steps.",
        ],
      },
      {
        h2: "Step 4: Solve the problem",
        list: [
          "13. Size of the problem: talk about whether a problem is small (a broken crayon), medium (a lost toy) or big (someone is hurt), and whether the reaction matches it. Use this only when your child is calm.",
          "14. Choice cards: make picture cards of things your child can do when upset: take a break, breathe, ask for help, hug, squeeze a pillow. Let them choose.",
          "15. Replay and repair: later, when everyone is calm, talk through what happened: “You felt angry when your tower fell. Next time, what could help?”",
        ],
      },
      {
        h2: "What to do in the middle of a meltdown",
        paras: [
          "When a child is overwhelmed, the thinking part of the brain is not ready for lessons. Keep everyone safe, use very few words, lower noise and demands, and stay nearby. Teach the skills above when your child is calm, so they are ready to use them next time. For autistic children, overwhelm may be a meltdown or shutdown caused by overload rather than a tantrum; see our guide to autism meltdowns.",
        ],
      },
      {
        h2: "Tips for autistic children and children with ADHD",
        list: [
          "Use visuals: feelings charts, choice cards and breathing pictures are easier to use than words when upset.",
          "Notice sensory triggers such as noise, crowds, clothing or hunger, and reduce them where you can.",
          "Accept your child’s own regulation strategies, such as rocking, flapping or humming, when they are safe.",
          "Practice skills when calm, many times, so they become automatic.",
          "Expect progress to be slow and uneven. Regulation is harder when tired, ill or stressed, for every child.",
        ],
      },
      {
        h2: "When to ask for help",
        paras: [
          "Talk to your child’s doctor if outbursts are very frequent or intense, put anyone at risk, last much longer than you would expect, or come with ongoing worry, sadness or sleep problems. A psychologist, occupational therapist or counselor can help with strategies that fit your child.",
        ],
      },
    ],
    faqs: [
      ["What is emotional regulation in children?", "It is a child’s growing ability to notice their feelings and manage them in healthy ways, such as breathing, taking a break or asking for help, instead of being completely overwhelmed by them."],
      ["At what age do children learn to regulate emotions?", "It develops gradually through childhood. Toddlers rely mostly on adults to calm them. Between about 3 and 7, children start using simple strategies, and the skills keep developing into adulthood."],
      ["What are good calm-down strategies for kids?", "Slow breathing games, heavy work, squeezing playdough, a calm-down corner, a calm box with sensory tools and picture choice cards all help children calm down."],
      ["Is a calm-down corner the same as time-out?", "No. A calm-down corner is a comforting space a child can choose to help them feel better. It should never be used as a punishment."],
      ["How do I help an autistic child regulate emotions?", "Use visual supports, reduce sensory triggers, accept safe self-regulation like stimming, and practice calming strategies when your child is calm."],
    ],
    products: [
      { label: "Visual supports and printables for home", href: "/shop" },
      { label: "Bloom Focus: attention and self-regulation games", href: "/apps/bloom-focus" },
    ],
    sources: [
      { label: "Harvard Center on the Developing Child: Executive function and self-regulation", href: "https://developingchild.harvard.edu/science/key-concepts/executive-function/" },
      { label: "CDC: Developmental milestones", href: "https://www.cdc.gov/act-early/milestones/" },
    ],
  },
  {
    slug: "sensory-processing-disorder-in-children",
    title: "Sensory Processing Disorder in Children: Signs, Types and How to Help",
    seoTitle: "Sensory Processing Disorder in Children: Signs & Help",
    description: "What sensory processing issues look like in children, over- and under-responsiveness, sensory seeking, links with autism and ADHD, and practical ways to help.",
    keyword: "sensory processing disorder",
    keywords: ["sensory processing disorder", "sensory processing disorder in children", "signs of sensory processing issues", "sensory seeking child", "sensory overload in kids", "sensory diet"],
    published: "2026-12-08", updated: "2026-12-08", readMinutes: 9, tag: "Sensory processing",
    cover: { image: "/blog/sensory-processing.jpg", alt: "A head with a brain surrounded by the senses: sight, hearing, smell, taste and touch", tint: "#e6e4f5", tint2: "#c9c5ea", emoji: ["1f9e0", "1f4a7"] },
    intro: [
      "Your child screams when you brush their hair, refuses socks with seams, and covers their ears at the hand dryer. Or they crash into furniture, chew their sleeves and never seem to sit still. These can be signs that a child processes sensory information differently.",
      "This guide explains what sensory processing issues are, the main patterns to look for, how they relate to autism and ADHD, and practical ways to help your child feel more comfortable at home and school.",
    ],
    sections: [
      {
        h2: "What is sensory processing?",
        paras: [
          "Sensory processing is how the brain takes in and responds to information from the senses: sight, sound, touch, taste and smell, plus three “hidden” senses. These are the vestibular sense (balance and movement), proprioception (where the body is and how much force to use) and interoception (inner body signals like hunger, thirst and needing the toilet).",
          "When sensory processing works smoothly, children barely notice it. When it does not, everyday experiences can feel too much, too little, or confusing, and children react in ways that make sense to them but can puzzle adults.",
        ],
      },
      {
        h2: "Is sensory processing disorder a real diagnosis?",
        paras: [
          "“Sensory processing disorder” (SPD) is a widely used term, but it is not listed as a separate diagnosis in the DSM-5, the main manual used to diagnose developmental conditions. Professionals agree that sensory processing differences are real and common, especially in autistic children and children with ADHD, but they debate whether SPD should be its own diagnosis.",
          "For parents, the label matters less than the help. An occupational therapist can assess your child’s sensory responses and suggest support, whatever term is used.",
        ],
      },
      {
        h2: "The three main patterns",
        list: [
          "Over-responsive (sensory avoiding): sensations feel too strong. The child may hate loud noises, tags, messy hands, hair washing or crowds, and may avoid them or react with distress.",
          "Under-responsive: sensations do not register strongly. The child may not notice their name being called, being messy, getting hurt, or feeling hungry or cold, and may seem slow to respond.",
          "Sensory seeking: the child craves more input. They may crash, spin, jump, chew, touch everything or make lots of noise to get the input their body needs.",
        ],
        after: [
          "Many children show a mix, for example avoiding sounds but seeking movement. Patterns can also change with tiredness, stress and environment.",
        ],
      },
      {
        h2: "Common signs by sense",
        list: [
          "Touch: dislikes tags, seams, certain fabrics, hair brushing, nail cutting or messy play; or touches everything constantly.",
          "Sound: covers ears at everyday noises, is upset by hand dryers or vacuum cleaners; or makes loud noises and seems not to hear.",
          "Sight: bothered by bright lights or busy rooms; or stares at lights and spinning objects.",
          "Taste and smell: very limited foods due to texture or smell; or licks and chews non-food items.",
          "Movement and balance: fearful of swings, slides or having feet off the ground; or spins and climbs without getting dizzy.",
          "Body awareness: clumsy, bumps into things, uses too much force; or seeks tight hugs, crashing and heavy pressure.",
          "Inner signals: does not notice hunger, thirst or needing the toilet until it is urgent.",
        ],
      },
      {
        h2: "Sensory processing, autism and ADHD",
        paras: [
          "Sensory differences are so common in autism that they are part of the diagnostic criteria. Many children with ADHD also have sensory differences, and they can also occur in children with anxiety, developmental delays or no other diagnosis. If you notice sensory signs together with differences in communication, social interaction or attention, mention them all to your child’s doctor.",
        ],
      },
      {
        h2: "How to help at home",
        list: [
          "Become a sensory detective: notice what your child avoids, seeks and what calms them, and when problems happen.",
          "Adapt the environment: tagless clothes, softer lighting, noise-reducing headphones, a quiet corner.",
          "Prepare for hard moments: warn before haircuts or loud places, give a job, bring comfort items.",
          "Offer safe ways to seek input: a trampoline, swing, crash cushion, chewy necklace or heavy work like carrying shopping.",
          "Never force a sensation: let your child explore new textures and foods at their own pace, using tools if they prefer.",
          "Build in calming input before demanding tasks, such as wall push-ups before homework.",
        ],
      },
      {
        h2: "What is a sensory diet?",
        paras: [
          "Occupational therapists sometimes create a “sensory diet”: a personalized plan of sensory activities spread through the day to help a child stay calm, alert and ready to learn. It might include jumping before school, chewing gum during class and a deep-pressure hug at bedtime. Research on specific sensory therapies is still developing, so ask your therapist how they will set goals and measure whether a plan is helping your child.",
        ],
      },
      {
        h2: "When to get an evaluation",
        paras: [
          "Ask your child’s doctor about an occupational therapy evaluation if sensory reactions are intense, frequent, or getting in the way of eating, sleeping, dressing, learning, play or family life. The doctor can also check for other causes, such as hearing or vision problems, and consider autism or ADHD if other signs are present.",
        ],
      },
    ],
    faqs: [
      ["What are the signs of sensory processing disorder?", "Strong reactions to touch, sounds, lights, textures or movement; or the opposite, seeking lots of input by crashing, spinning or chewing; plus difficulty noticing body signals like hunger or needing the toilet."],
      ["Is sensory processing disorder a form of autism?", "No, but sensory differences are very common in autistic people and are part of the autism diagnostic criteria. Children can also have sensory differences without being autistic."],
      ["Can a child outgrow sensory processing issues?", "Many children become more comfortable as they grow and learn strategies, and support from an occupational therapist can help. Some sensory preferences continue into adulthood."],
      ["What is a sensory seeking child?", "A child who craves extra sensory input, such as jumping, crashing, spinning, chewing or touching everything. Giving safe ways to get that input often helps them feel calmer."],
      ["Who diagnoses sensory processing problems?", "An occupational therapist can assess sensory processing. A doctor or psychologist may also assess for related conditions such as autism or ADHD."],
    ],
    products: [
      { label: "Hands-on and sensory-friendly learning resources", href: "/shop" },
      { label: "Nexia Bridge: one shared plan for parents and therapists", href: "/apps/nexia-bridge" },
    ],
    sources: [
      { label: "AOTA: What is occupational therapy?", href: "https://www.aota.org/about/what-is-ot" },
      { label: "ASHA: Autism spectrum disorder (sensory considerations)", href: "https://www.asha.org/practice-portal/clinical-topics/autism/" },
    ],
  },
  {
    slug: "social-skills-activities-for-kids",
    title: "Social Skills Activities for Kids: 15 Games for Sharing, Turn-Taking and Friendship",
    seoTitle: "Social Skills Activities for Kids: 15 Fun Games",
    description: "Fun social skills activities and games for kids, from turn-taking and conversation games to role play, with respectful tips for autistic children.",
    keyword: "social skills activities for kids",
    keywords: ["social skills activities for kids", "social skills games", "how to teach social skills to children", "turn taking games for kids", "friendship skills for kids", "social skills for autistic children"],
    published: "2026-12-04", updated: "2026-12-04", readMinutes: 9, tag: "Social skills",
    cover: { image: "/blog/social-skills.jpg", alt: "A group of people chatting and connecting with each other", tint: "#dde3e8", tint2: "#bfcad3", emoji: ["1f91d", "1f917"] },
    intro: [
      "Waiting for a turn, joining a game, saying sorry, starting a conversation: social skills can look effortless in some children and feel like a foreign language to others. The good news is that many social skills can be practiced, and the most effective practice is through play.",
      "This guide shares 15 social skills activities and games for home and school, grouped by skill, plus respectful tips for autistic children, whose social style may be different but is just as valid.",
    ],
    sections: [
      {
        h2: "What are social skills?",
        paras: [
          "Social skills are the ways we interact with others: taking turns, sharing, listening, starting and ending conversations, reading facial expressions, solving disagreements and understanding other people’s points of view. Children learn them slowly, through thousands of everyday interactions with family and friends.",
        ],
      },
      {
        h2: "Turn-taking and sharing games",
        list: [
          "1. Roll the ball: sit in a circle and roll a ball to someone while saying their name. Great for young children.",
          "2. Simple board games: games with dice and short turns teach waiting, following rules and coping with losing.",
          "3. Build together: take turns adding one block to a shared tower or one piece to a shared drawing.",
          "4. My turn, your turn: use a turn card or a toy microphone that shows whose turn it is to talk or play.",
        ],
      },
      {
        h2: "Conversation games",
        list: [
          "5. Conversation ball: each person who catches the ball answers a question, then asks one before throwing it on.",
          "6. Interview game: children take turns being a reporter, asking a friend three questions about their favorite things.",
          "7. Topic train: everyone adds one sentence about the same topic. If someone changes topic, the train “derails” and you start again.",
          "8. Two truths and a wish: older children share two true things and one wish; others ask questions to guess which is the wish.",
        ],
      },
      {
        h2: "Understanding feelings and faces",
        list: [
          "9. Emotion charades: act out a feeling for others to guess.",
          "10. Mirror faces: make a face and let your child copy it, then name the feeling together.",
          "11. Detective stories: while reading, ask how a character feels and what clues show it.",
        ],
      },
      {
        h2: "Role play and problem-solving",
        list: [
          "12. Puppet role play: use puppets or toys to act out situations such as asking to join a game, losing, or someone taking a toy.",
          "13. What would you do?: describe a situation (“A friend is sad at lunch”) and brainstorm kind responses.",
          "14. Social stories: short, simple picture stories that explain a social situation and what usually happens in it.",
          "15. Practice playdates: short, structured playdates with one friend and a planned activity are easier than large groups.",
        ],
      },
      {
        h2: "Tips for making it work",
        list: [
          "Keep games short and fun, and stop before frustration sets in.",
          "Model the skill first and narrate it: “I’m waiting for my turn. Now it’s my turn!”",
          "Praise specific skills: “You asked Sam a question about his dog. That was a great way to chat!”",
          "Practice in real life, too: greetings at the shop, taking turns at the park, sharing at dinner.",
          "Use your child’s interests as conversation topics, especially for children with strong interests.",
        ],
      },
      {
        h2: "A respectful approach for autistic children",
        paras: [
          "Autistic children often communicate and connect differently, not less. Many prefer deep conversations about shared interests, honest and direct communication, or parallel play next to a friend. These are real ways of connecting. Research on the “double empathy problem” suggests misunderstandings between autistic and non-autistic people go both ways.",
          "Focus on skills your child wants and finds useful, such as how to join a game or ask for help, rather than forcing eye contact or hiding harmless autistic traits. Friendships with other autistic or neurodivergent children can be especially comfortable and meaningful.",
        ],
      },
      {
        h2: "When to ask for help",
        paras: [
          "Talk to your child’s doctor, teacher or a speech-language therapist if your child seems lonely or upset about friendships, has great difficulty taking part in play, or if social differences come with other concerns about communication, development or behavior.",
        ],
      },
    ],
    faqs: [
      ["What are some social skills activities for kids?", "Turn-taking board games, conversation ball, the interview game, emotion charades, puppet role play, social stories and short structured playdates."],
      ["How can I teach my child social skills?", "Model skills in everyday life, practice through short games, praise specific skills you see, and give real-life chances to use them, such as playdates and greetings."],
      ["At what age do children learn to share?", "Toddlers are still learning, and sharing is hard for them. Most children share more willingly between about 3 and 5, with lots of practice and adult support."],
      ["How do I help an autistic child make friends?", "Build on shared interests, offer structured activities with one friend at a time, teach skills your child wants to learn, and value the ways your child likes to connect."],
      ["What is a social story?", "A short, simple story, often with pictures, that explains a social situation and what usually happens, helping a child know what to expect."],
    ],
    products: [
      { label: "Visual supports and printables for home and school", href: "/shop" },
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
    ],
    sources: [
      { label: "ASHA: Social communication", href: "https://www.asha.org/public/speech/development/social-communication/" },
      { label: "CDC: Developmental milestones", href: "https://www.cdc.gov/act-early/milestones/" },
    ],
  },
  {
    slug: "signs-of-developmental-delay",
    title: "Signs of Developmental Delay in Babies and Toddlers and What to Do",
    seoTitle: "Signs of Developmental Delay in Babies and Toddlers",
    description: "Signs of developmental delay by age, the five areas of development, global developmental delay, common causes and how to get screening and early intervention.",
    keyword: "signs of developmental delay",
    keywords: ["signs of developmental delay", "developmental delay in toddlers", "global developmental delay", "developmental milestones checklist", "baby not meeting milestones", "early intervention services"],
    published: "2026-11-30", updated: "2026-11-30", readMinutes: 10, tag: "Developmental milestones",
    cover: { image: "/blog/developmental-milestones.png", alt: "Babies and toddlers at different stages: walking, playing peekaboo, drinking from a cup, sitting with blocks and clinging to a parent", tint: "#d4f6fb", tint2: "#a9e8f2", emoji: ["1f331", "1f4c8"] },
    intro: [
      "Every baby develops at their own pace. Some walk at 9 months, others at 15. But when a child is behind in one or more areas, parents often get mixed messages: “Don’t compare” on one side and a nagging worry on the other.",
      "This guide explains the five areas of development, key signs to watch for by age, what “global developmental delay” means, common causes, and how to get screening and early intervention. Acting early never hurts, and it can help a lot.",
    ],
    sections: [
      {
        h2: "The five areas of development",
        list: [
          "Gross motor: big movements like rolling, sitting, crawling, walking, running and jumping.",
          "Fine motor: hand and finger skills like grasping, picking up small items, stacking and scribbling.",
          "Speech and language: understanding words, babbling, talking and using gestures.",
          "Cognitive: thinking, learning, problem-solving and play skills.",
          "Social and emotional: smiling, interacting with others, showing feelings and playing with people.",
        ],
        after: [
          "A developmental delay means a child has not reached expected milestones in one or more of these areas. A delay in one area is common; a delay in several areas may need a closer look.",
        ],
      },
      {
        h2: "Signs to watch for by age",
        list: [
          "By 2 months: not smiling when you talk or smile, not reacting to loud sounds, not watching you as you move.",
          "By 4 months: not holding the head steady when held up, not making cooing sounds, not bringing hands to the mouth.",
          "By 6 months: not reaching for toys, not laughing, not rolling from tummy to back.",
          "By 9 months: not sitting without support, not responding to their name, not making babbling sounds like “mamama”.",
          "By 12 months: not pulling up to stand, not waving bye-bye, not picking up small things with thumb and finger.",
          "By 18 months: not walking without holding on, not saying at least three words, not pointing to show you something.",
          "By 2 years: not kicking a ball, not saying two-word phrases, not pointing to things in a book when asked.",
          "By 3 years: not talking in short conversations, not playing pretend, not using hands to twist things like doorknobs or lids.",
          "At any age: losing skills they once had. Contact your child’s doctor promptly.",
        ],
        after: [
          "These are based on the CDC’s milestone checklists, which list skills most children (75% or more) show by each age. Use the free CDC milestone tracker for a full list.",
        ],
      },
      {
        h2: "Premature babies and corrected age",
        paras: [
          "If your baby was born early, doctors usually use corrected age (age from the due date, not the birth date) when checking milestones, typically until about age 2. A baby born two months early who is now six months old is checked against four-month milestones.",
        ],
      },
      {
        h2: "What is global developmental delay?",
        paras: [
          "Global developmental delay is a term doctors use for children under 5 who are significantly behind in two or more areas of development. It describes where a child is now, not their future. Some children catch up, others are later diagnosed with a specific condition, and many make steady progress with support.",
        ],
      },
      {
        h2: "Common causes of developmental delay",
        list: [
          "Premature birth or complications around birth.",
          "Genetic conditions such as Down syndrome or fragile X syndrome.",
          "Hearing or vision problems, which can affect speech, learning and movement.",
          "Autism, which affects social communication and often language.",
          "Cerebral palsy and other conditions that affect movement.",
          "Serious illness, malnutrition or exposure to toxins such as lead.",
          "Often, no single cause is found, and the focus is on support.",
        ],
      },
      {
        h2: "How developmental screening works",
        paras: [
          "In the United States, the American Academy of Pediatrics recommends developmental screening with a standard questionnaire at the 9-, 18- and 30-month well-child visits, plus autism screening at 18 and 24 months. Screening is quick and is often done by parents filling in a form.",
          "Screening is not a diagnosis. If it shows a possible delay, the next step is a full developmental evaluation by specialists, such as a developmental pediatrician, speech therapist, occupational therapist or physical therapist.",
        ],
      },
      {
        h2: "What to do if you are worried",
        list: [
          "Track milestones using the CDC’s free checklists or app, and note what your child can and cannot do yet.",
          "Talk to your child’s doctor. Bring your notes and short videos. Ask, “Can we do a developmental screening?”",
          "Ask for a hearing and vision check.",
          "In the U.S., contact your state’s early intervention program for children under 3. You can usually refer your child yourself, and evaluations are free.",
          "For children 3 and older, contact your local public school district for a free evaluation, even if your child is not in school yet.",
          "Do not wait and see. Early support helps children make the most progress, and a delay that turns out to be minor costs nothing to check.",
        ],
      },
      {
        h2: "How early intervention helps",
        paras: [
          "Early intervention services may include speech therapy, occupational therapy, physical therapy, developmental support and family coaching, often at home or in everyday settings. Because the brain develops so quickly in the first years of life, support during this time can make a lasting difference, and parents learn strategies they can use every day.",
        ],
      },
    ],
    faqs: [
      ["What are the signs of developmental delay?", "Not reaching expected milestones for movement, hand skills, speech, thinking or social interaction, such as not sitting by 9 months, not walking by 18 months or not using two-word phrases by 2 years, and losing skills at any age."],
      ["What is global developmental delay?", "It is a term for children under 5 who are significantly behind in two or more areas of development. It describes current development, not the child’s future."],
      ["Can a child with developmental delay catch up?", "Some children catch up, especially with early support. Others continue to need support. Early intervention helps all children make the most progress they can."],
      ["What causes developmental delay?", "Causes include premature birth, genetic conditions, hearing or vision problems, autism, cerebral palsy, illness and environmental factors. Often no single cause is found."],
      ["Who should I talk to about developmental delay?", "Start with your child’s doctor and ask for a developmental screening. In the U.S., you can also contact your state’s early intervention program directly for children under 3."],
    ],
    products: [
      { label: "Nexia Bridge: one shared plan for the parent, therapists and teachers", href: "/apps/nexia-bridge" },
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
    ],
    sources: [
      { label: "CDC: Developmental milestones", href: "https://www.cdc.gov/act-early/milestones/" },
      { label: "CDC: Developmental monitoring and screening", href: "https://www.cdc.gov/child-development/screening/index.html" },
      { label: "U.S. Department of Education: IDEA Part C early intervention", href: "https://sites.ed.gov/idea/" },
    ],
  },
  {
    slug: "screen-time-for-toddlers",
    title: "Screen Time for Toddlers: How Much Is OK? Guidelines and Practical Tips",
    seoTitle: "Screen Time for Toddlers: How Much Is OK?",
    description: "Screen time guidelines for babies, toddlers and preschoolers, how screens affect speech and attention, and practical ways to set healthy limits at home.",
    keyword: "screen time for toddlers",
    keywords: ["screen time for toddlers", "how much screen time for a 2 year old", "screen time guidelines by age", "screen time and speech delay", "educational apps for toddlers", "how to reduce screen time"],
    published: "2026-11-26", updated: "2026-11-26", readMinutes: 8, tag: "Screen time & learning",
    cover: { image: "/blog/screen-time-toddlers.jpg", alt: "Screens and little ones: a parent reading with a toddler, with talk, play, read and video call shown as better choices", fit: "contain", fill: "#fbf5ea", tint: "#fbf5ea", tint2: "#f3e3c6", emoji: ["1f4f1", "23f1"] },
    intro: [
      "Tablets keep a toddler happy at a restaurant. Cartoons buy ten minutes to cook dinner. Video calls let grandparents far away see the baby grow. Screens are part of family life, and most parents wonder whether they are using them too much.",
      "This guide sums up the main expert guidelines for screen time by age, explains how screens can affect toddlers’ speech, attention and sleep, and gives practical, realistic tips for healthy screen habits, without guilt.",
    ],
    sections: [
      {
        h2: "Screen time guidelines by age",
        list: [
          "Under 18 to 24 months: the American Academy of Pediatrics (AAP) recommends avoiding screen media other than video chatting.",
          "18 to 24 months: if you introduce screens, choose high-quality programs and watch together, talking about what you see.",
          "2 to 5 years: the AAP recommends limiting screen use to about 1 hour a day of high-quality programming, ideally watched with an adult.",
          "The World Health Organization (WHO) guidance is similar: no sedentary screen time for children under 2, and no more than 1 hour a day for 2- to 4-year-olds, with less being better.",
        ],
        after: [
          "Video chatting with family is treated differently from other screen time, because it involves real back-and-forth conversation.",
        ],
      },
      {
        h2: "Why toddlers learn less from screens",
        paras: [
          "Toddlers learn language best from live, responsive interaction: a real person who looks at them, waits for their response and replies. Research shows young children learn new words much less easily from videos than from people, sometimes called the “video deficit”.",
          "Screens can also crowd out the activities toddlers need most: talking, playing, moving, exploring and sleeping. And background TV, even when no one is watching, reduces how much adults talk to children.",
        ],
      },
      {
        h2: "Screen time and speech delay",
        paras: [
          "Several studies have linked more screen time in toddlers with smaller vocabularies and later talking, especially when children watch alone. Screens are rarely the only cause of a speech delay, but reducing screen time and replacing it with talking and play is a simple, helpful step for any child who is learning to talk.",
          "If your child is not meeting speech milestones, do not just reduce screens and wait. Ask your doctor about a hearing test and a speech-language evaluation as well.",
        ],
      },
      {
        h2: "Screens, sleep and attention",
        paras: [
          "Screens before bed can delay sleep, both because of the stimulating content and the light from the screen. Fast-paced shows with constant scene changes may also make slower, everyday activities feel less interesting by comparison. Keep screens out of bedrooms and switch them off at least an hour before bedtime.",
        ],
      },
      {
        h2: "How to choose better screen time",
        list: [
          "Choose slow-paced programs with simple stories, real-life situations and characters who talk to the child.",
          "Look for apps without ads, in-app purchases or endless autoplay.",
          "Watch together and talk about it: “Look, the dog is jumping! What will he do next?”",
          "Connect it to real life: after a show about animals, look at a farm book or visit a park.",
          "Prefer apps that encourage making, talking or moving, not just tapping for rewards.",
        ],
      },
      {
        h2: "Practical tips to reduce screen time",
        list: [
          "Create screen-free zones and times: meals, the car on short trips, bedrooms and the hour before bed.",
          "Use a visual timer or a first–then board so the end of screen time is predictable: “When the timer rings, screen off, then bath.”",
          "Have a “boredom box” of simple activities ready: stickers, playdough, blocks, books.",
          "Give a warning before turning screens off, and offer a fun next activity.",
          "Turn off background TV when no one is watching.",
          "Model the habits you want: put your own phone away during play and meals.",
          "Be kind to yourself. A little extra screen time on a hard day is not a failure.",
        ],
      },
      {
        h2: "What about AAC and therapy apps?",
        paras: [
          "A communication app on a tablet (AAC) is not entertainment screen time. It is a child’s voice and should always be available. Therapy and learning apps recommended by your child’s therapist can also be useful when used with an adult. The goal is not zero screens, but screens that support connection, communication and learning.",
        ],
      },
    ],
    faqs: [
      ["How much screen time is OK for a 2-year-old?", "The AAP recommends no more than about 1 hour a day of high-quality programming for children aged 2 to 5, ideally watched with a parent."],
      ["Should babies watch TV?", "Experts recommend avoiding screen media for babies under 18 to 24 months, except video chatting with family."],
      ["Can screen time cause speech delay?", "Studies link high screen time in toddlers with later talking and smaller vocabularies, especially when watching alone. It is rarely the only cause, so get a speech evaluation if your child is behind on milestones."],
      ["Are educational apps good for toddlers?", "Some can be, especially slow-paced apps without ads that you use together. They do not replace talking, reading and play with people."],
      ["How do I reduce my toddler’s screen time without tantrums?", "Use predictable routines, give warnings, use a visual timer, offer a fun next activity and create screen-free times like meals and bedtime."],
    ],
    products: [
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
      { label: "Screen-free printables and learning activities", href: "/shop" },
    ],
    sources: [
      { label: "HealthyChildren.org: Family media plan", href: "https://www.healthychildren.org/English/fmp/Pages/MediaPlan.aspx" },
      { label: "WHO: To grow up healthy, children need to sit less and play more", href: "https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more" },
    ],
  },
  {
    slug: "how-to-teach-articles-to-kids",
    title: "How to Teach A, An and The to Kids: Simple Rules and Fun Games",
    seoTitle: "How to Teach A, An and The to Kids: Rules and Games",
    description: "Simple rules for teaching articles a, an and the to kids, with examples, common mistakes, fun games and tips for children learning English as a second language.",
    keyword: "how to teach a an the",
    keywords: ["how to teach a an the", "articles for kids", "a and an rules for kids", "when to use a or an", "articles worksheets for kids", "teaching articles to ESL students"],
    published: "2026-11-22", updated: "2026-11-22", readMinutes: 8, tag: "Grammar for kids",
    cover: { image: "/blog/grammar-for-kids.webp", alt: "The word Grammar spelled out on a row of colorful books", fit: "contain", fill: "#a8dcfb", tint: "#a8dcfb", tint2: "#d6effd", emoji: ["1f524", "1f4d6"] },
    intro: [
      "A, an and the are some of the most common words in English, yet they are surprisingly tricky to explain. Why do we say “an apple” but “a unicorn”? Why “the sun” but “a star”? For young children and children learning English as a second language, articles can be confusing.",
      "This guide gives you simple rules children can understand, clear examples, common mistakes, and fun games to practice articles at home or in class.",
    ],
    sections: [
      {
        h2: "What are articles?",
        paras: [
          "Articles are small words that come before a noun. English has three: a, an and the. “A” and “an” are used for any one thing, and “the” is used for a specific thing that we both know about.",
        ],
      },
      {
        h2: "Rule 1: A or an? Listen to the sound",
        list: [
          "Use “a” before a word that starts with a consonant sound: a cat, a dog, a big apple.",
          "Use “an” before a word that starts with a vowel sound: an apple, an egg, an ice cream, an orange, an umbrella.",
          "It is about the sound, not the letter: an hour (the h is silent), a unicorn (it sounds like “you”), a uniform, an honest friend.",
        ],
        after: [
          "Teaching tip: say the word out loud. If it starts with a, e, i, o or u sound, use “an”. Saying “a apple” feels bumpy in the mouth; “an apple” flows smoothly. Children can feel the difference.",
        ],
      },
      {
        h2: "Rule 2: A/an for any one, the for a specific one",
        list: [
          "“I want a cookie.” Any cookie will do.",
          "“I want the cookie on the plate.” A specific cookie we can both see.",
          "First mention uses a/an, second mention uses the: “I saw a dog. The dog was wagging its tail.”",
          "Use “the” for one-of-a-kind things: the sun, the moon, the sky, the ocean.",
        ],
      },
      {
        h2: "Rule 3: Sometimes no article at all",
        list: [
          "Talking about things in general with plural nouns: “I like dogs.” “Cats are soft.”",
          "Many uncountable nouns in general: “I drink milk.” “Water is wet.”",
          "Names of people and most places: “Sara lives in Paris.”",
        ],
        after: [
          "For young children, focus on rules 1 and 2 first. Rule 3 can come later.",
        ],
      },
      {
        h2: "Common mistakes to look out for",
        list: [
          "“A apple” instead of “an apple”.",
          "“An unicorn” instead of “a unicorn”, because it starts with a vowel letter but a “you” sound.",
          "Leaving the article out: “I have dog” instead of “I have a dog.”",
          "Using “the” for first mention: “I saw the bird” when the listener does not know which bird.",
        ],
      },
      {
        h2: "Fun games to practice articles",
        list: [
          "Article sort: make picture cards and sort them into an “a” box and an “an” box. Say each word aloud before sorting.",
          "Mystery bag: pull an object out of a bag and say “It’s a ___” or “It’s an ___”.",
          "I spy with articles: “I spy a red car.” “I spy an orange.”",
          "Story detective: read a short story and highlight a/an in one color and the in another. Notice when “a dog” becomes “the dog”.",
          "Fill-in book: use a print-and-play book with velcro word cards, so children choose the right article for each picture.",
          "Article bingo: call out nouns; children cover the matching “a” or “an” picture.",
        ],
      },
      {
        h2: "Tips for children learning English as a second language",
        paras: [
          "Many languages, such as Urdu, Hindi, Chinese, Japanese and Russian, do not use articles the way English does, so children who speak these languages may leave articles out or use them differently. This is a normal part of learning English, not a sign of a learning difficulty.",
          "Lots of listening, reading aloud together and gentle modeling help most. If a child says “I have cat”, simply reply, “Oh, you have a cat? What is the cat’s name?” and keep the conversation going.",
        ],
      },
      {
        h2: "At what age do children learn articles?",
        paras: [
          "Children who grow up speaking English usually start using articles in speech between about 2 and 3 years old, without being taught any rules. Explicit grammar teaching of a, an and the usually begins in the early school years, around ages 5 to 7, when children are reading and writing sentences.",
        ],
      },
    ],
    faqs: [
      ["How do you explain a and an to kids?", "Tell them to listen to the first sound of the next word. If it starts with a vowel sound (a, e, i, o, u), use “an”, like an apple. Otherwise use “a”, like a cat."],
      ["When do you use “the”?", "Use “the” when you mean a specific thing both people know about, for something mentioned before, or for one-of-a-kind things like the sun and the moon."],
      ["Why is it “an hour” but “a unicorn”?", "The rule depends on sound, not spelling. “Hour” starts with a vowel sound because the h is silent; “unicorn” starts with a “you” sound, which is a consonant sound."],
      ["At what age should children learn articles?", "Children usually start using articles in speech around ages 2 to 3, and are taught the rules explicitly around ages 5 to 7."],
      ["How can I make learning articles fun?", "Use sorting games, a mystery bag, I spy, story detective highlighting, bingo and print-and-play books with movable word cards."],
    ],
    products: [
      { label: "Articles: A, An and The interactive e-book", href: "/shop/articles-all-types" },
      { label: "Articles: print-and-play storybook with velcro word cards", href: "/shop/grammar-articles-all-types" },
    ],
    sources: [
      { label: "Cambridge Dictionary: Articles (a/an, the)", href: "https://dictionary.cambridge.org/grammar/british-grammar/articles-a-an-the" },
      { label: "British Council LearnEnglish Kids: Grammar practice", href: "https://learnenglishkids.britishcouncil.org/grammar-practice" },
    ],
  },
  {
    slug: "separation-anxiety-in-children",
    title: "Separation Anxiety in Children: How to Make Goodbyes Easier",
    seoTitle: "Separation Anxiety in Children: Easier Goodbyes",
    description: "What separation anxiety in babies, toddlers and children looks like, when it is normal, tips for daycare and school drop-offs, and when to ask for help.",
    keyword: "separation anxiety in children",
    keywords: ["separation anxiety in children", "toddler separation anxiety", "separation anxiety at daycare drop off", "child cries when mom leaves", "separation anxiety disorder in kids", "how to help a clingy child"],
    published: "2026-12-09", updated: "2026-12-09", readMinutes: 8, tag: "Anxiety & feelings",
    cover: { image: "/blog/separation-anxiety.jpg", alt: "A person hiding their face, with worried thoughts swirling around them", focus: "50% 85%", tint: "#ffffff", tint2: "#dbe9f7", emoji: ["1f917", "1f3e1"] },
    intro: [
      "Tears at the daycare door. A toddler who wraps around your leg when you try to leave the room. A 5-year-old with a tummy ache every school morning. Separation anxiety can be heartbreaking for parents, and exhausting for everyone.",
      "The good news is that separation anxiety is a normal part of development for most children, and there are simple ways to make goodbyes easier. This guide explains when it is typical, how to handle drop-offs, and the signs that a child may need extra support.",
    ],
    sections: [
      {
        h2: "What is separation anxiety?",
        paras: [
          "Separation anxiety is the worry or distress a child feels when apart from a parent or main caregiver. In babies and toddlers, it is actually a sign of healthy attachment: your child has learned that you are special, but does not yet fully understand that you will always come back.",
        ],
      },
      {
        h2: "When is separation anxiety normal?",
        list: [
          "6 to 8 months: many babies start to show distress when a parent leaves and wariness of strangers.",
          "10 to 18 months: separation anxiety often peaks. Crying at drop-off and clinginess are very common.",
          "2 to 3 years: it usually eases as children understand that parents return and feel safe with other caregivers.",
          "New flare-ups are common at any age after changes: starting daycare or school, a new baby, moving house, illness or a long holiday.",
        ],
      },
      {
        h2: "How to make goodbyes easier",
        list: [
          "Practice short separations first: leave your child with a trusted person for a few minutes, then gradually longer.",
          "Create a goodbye ritual: a special hug, a high five and a wave at the window. Keep it short and the same each time.",
          "Never sneak out. It may avoid tears today, but it makes children more watchful and anxious next time.",
          "Say when you will return in a way your child understands: “I’ll pick you up after nap time” or “after snack”.",
          "Keep your goodbye calm and confident. Children read your face and tone, so a warm, upbeat goodbye tells them they are safe.",
          "Leave once you have said goodbye. Coming back again and again makes it harder.",
          "Always come back when you said you would. Trust grows from keeping that promise.",
        ],
      },
      {
        h2: "Tips for daycare and school drop-offs",
        list: [
          "Visit the new place together before the first day, and meet the teacher.",
          "Arrive a little early so your child can settle before the room gets busy.",
          "Bring a comfort item from home, such as a small toy or a photo of the family.",
          "Ask the caregiver to help with the handover by offering a favorite activity.",
          "Use a picture schedule or simple social story showing the day: “Mom drops me off, I play, I have lunch, Mom picks me up.”",
          "Ask the teacher how long the crying lasted. Most children settle within minutes of the parent leaving.",
        ],
      },
      {
        h2: "At home and at bedtime",
        paras: [
          "Play peekaboo and hide-and-seek with babies and toddlers. These games teach that people who disappear come back. Read picture books about saying goodbye and coming back. At bedtime, keep a predictable routine, use a night-light if it helps, and return briefly and calmly if your child calls, rather than staying until they fall asleep every night.",
        ],
      },
      {
        h2: "Separation anxiety in autistic children",
        paras: [
          "Autistic children may find separations harder because transitions, new people and unpredictable changes are more stressful. Visual schedules, photos of the new place and people, social stories and keeping the drop-off routine exactly the same can help a lot. Let the caregiver know what calms your child and how they communicate.",
        ],
      },
      {
        h2: "When is it separation anxiety disorder?",
        paras: [
          "Separation anxiety disorder is when the fear is much stronger than expected for a child’s age, lasts at least four weeks and gets in the way of daily life. Signs can include constant worry that something bad will happen to a parent, refusing to go to school or sleep alone, nightmares about separation, and frequent stomachaches or headaches before separations.",
          "If you notice these signs, especially in a school-age child, talk to your child’s doctor. Separation anxiety disorder responds well to treatment, most often a type of talking therapy called cognitive behavioral therapy (CBT), which usually includes parents.",
        ],
      },
    ],
    faqs: [
      ["At what age is separation anxiety worst?", "It often peaks between about 10 and 18 months and usually eases by around age 3, though it can return briefly after big changes."],
      ["Should I sneak out to avoid tears at daycare?", "No. Sneaking out can make children more anxious and clingy. A short, warm, predictable goodbye works better over time."],
      ["How long does separation anxiety at daycare last?", "Many children settle within a few days to a few weeks of starting. Most stop crying within minutes of the parent leaving."],
      ["What is separation anxiety disorder?", "It is when fear of separation is much stronger than expected for a child’s age, lasts at least four weeks and interferes with daily life, such as school or sleep."],
      ["How can I help my child with separation anxiety at bedtime?", "Keep a predictable routine, offer a comfort item, use a night-light if needed, and return briefly and calmly when called rather than staying every night."],
    ],
    products: [
      { label: "Visual schedules and printables for routines", href: "/shop" },
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
    ],
    sources: [
      { label: "HealthyChildren.org: Soothing your child’s separation anxiety", href: "https://www.healthychildren.org/English/ages-stages/toddler/Pages/Soothing-Your-Childs-Separation-Anxiety.aspx" },
      { label: "CDC: Anxiety and depression in children", href: "https://www.cdc.gov/children-mental-health/about/about-anxiety-and-depression-in-children.html" },
    ],
  },
  {
    slug: "bedwetting-in-children",
    title: "Bedwetting in Children: Causes, Tips and When to See a Doctor",
    seoTitle: "Bedwetting in Children: Causes, Tips and Help",
    description: "Why bedwetting happens, how common it is by age, practical tips that help, bedwetting alarms and treatment, and the signs that need a doctor’s check.",
    keyword: "bedwetting in children",
    keywords: ["bedwetting in children", "how to stop bedwetting", "bedwetting at age 7", "bedwetting alarm", "causes of bedwetting", "nocturnal enuresis"],
    published: "2026-12-02", updated: "2026-12-02", readMinutes: 8, tag: "Bedwetting & sleep",
    cover: { image: "/blog/bedwetting-sleep.jpg", alt: "A child sleeping peacefully in bed", fit: "contain", fill: "#ffffff", tint: "#ffffff", tint2: "#e3e9f7", emoji: ["1f319", "1f4a7"] },
    intro: [
      "Wet sheets again. Your child is upset, you are tired, and you are wondering whether something is wrong. Bedwetting is one of the most common childhood problems, yet families rarely talk about it, so many parents and children feel alone.",
      "This guide explains why bedwetting happens, how common it is at different ages, what really helps, and when to see a doctor. Most important of all: bedwetting is not your child’s fault, and it is not caused by laziness or bad parenting.",
    ],
    sections: [
      {
        h2: "How common is bedwetting?",
        paras: [
          "Very common. Staying dry at night is a separate skill from daytime toilet training and often comes much later. Bedwetting is usually not considered a medical problem before age 5. Around 15% of 5-year-olds still wet the bed, and it remains common at age 7 and even at 10. Each year, many children stop on their own.",
        ],
      },
      {
        h2: "Why does bedwetting happen?",
        list: [
          "Deep sleep: the child does not wake up when their bladder is full.",
          "Making a lot of urine at night: some children produce less of the hormone that slows urine production overnight.",
          "Smaller bladder capacity at night.",
          "Family history: bedwetting often runs in families. If a parent wet the bed as a child, their child is much more likely to.",
          "Constipation: a full bowel can press on the bladder. Treating constipation often helps bedwetting.",
          "Less often: urinary tract infection, diabetes, snoring and sleep apnea, or stress.",
        ],
      },
      {
        h2: "Tips that help",
        list: [
          "Spread drinks through the day: plenty in the morning and afternoon, and less in the last hour or two before bed.",
          "Avoid fizzy and caffeinated drinks, such as cola, iced tea and chocolate drinks, especially in the evening.",
          "Toilet before bed, and again just before lights out.",
          "Make the toilet easy to reach at night: a night-light, a clear path or a potty in the room.",
          "Check for constipation and treat it with your doctor’s help.",
          "Use waterproof mattress covers and layered sheets for quick changes.",
          "Reward helpful actions your child can control, such as drinking well and using the toilet before bed, not dry nights, which they cannot control.",
        ],
      },
      {
        h2: "What not to do",
        list: [
          "Never punish, shame or tease a child for wetting the bed. It is not deliberate, and stress can make it worse.",
          "Do not restrict drinks too much during the day; it can reduce bladder capacity.",
          "Do not rely on waking or carrying your child to the toilet at night. It may reduce wet beds, but it does not teach the body to wake up on its own.",
        ],
      },
      {
        h2: "Bedwetting alarms and treatment",
        paras: [
          "A bedwetting alarm is a small sensor in the underwear or on a mat that sounds when it gets wet. Over time it trains the brain to wake up, or to hold on, when the bladder is full. Alarms are one of the most effective long-term treatments, usually for children around 6 or 7 and older who are motivated to stop. They often take several weeks to a few months to work, and parents usually need to help the child wake at first.",
          "A doctor may also suggest medicine, such as desmopressin, which reduces urine production at night. It can be helpful for sleepovers and camps, or when an alarm has not worked. Always discuss options with your child’s doctor.",
        ],
      },
      {
        h2: "Bedwetting in autistic children",
        paras: [
          "Autistic children and children with ADHD or developmental delays may stay dry at night later than others. Sensory needs, difficulty noticing body signals and changes to routine can all play a part. Visual bedtime routines, comfortable bedding and calm, matter-of-fact clean-up help. The same medical checks and treatments apply.",
        ],
      },
      {
        h2: "When to see a doctor",
        list: [
          "Your child is 7 or older and still wets the bed regularly, or is upset about it.",
          "Your child starts wetting again after being dry for six months or more.",
          "There is daytime wetting, pain when peeing, or blood in the urine.",
          "Your child is very thirsty, peeing a lot, or losing weight.",
          "Your child snores loudly or seems to stop breathing during sleep.",
          "There is ongoing constipation.",
        ],
      },
    ],
    faqs: [
      ["At what age is bedwetting a concern?", "Bedwetting is usually not considered a medical problem before age 5. See a doctor if it continues at 7 or older, if your child is upset, or if wetting returns after a long dry period."],
      ["What causes bedwetting in children?", "Common causes are deep sleep, producing a lot of urine at night, a smaller night-time bladder capacity and family history. Constipation, infections and other medical issues are less common causes."],
      ["Do bedwetting alarms work?", "Yes. Alarms are one of the most effective long-term treatments for children around 6 or 7 and older, but they usually take several weeks to a few months to work."],
      ["Should I wake my child to pee at night?", "It may reduce wet beds, but it does not teach your child’s body to wake up on its own. Alarms and doctor-recommended treatments are more effective long-term."],
      ["Is bedwetting a sign of a medical problem?", "Usually not. But see a doctor if wetting starts again after a dry period, happens in the day, or comes with pain, thirst, snoring or constipation."],
    ],
    products: [
      { label: "Token economy kits for rewarding helpful habits", href: "/shop" },
      { label: "Nectar to Honey token economy kit", href: "/shop/tokens-nectar-to-honey-a4" },
    ],
    sources: [
      { label: "NHS: Bedwetting in children", href: "https://www.nhs.uk/conditions/bedwetting-in-children/" },
      { label: "NIDDK: Bladder control problems and bedwetting in children", href: "https://www.niddk.nih.gov/health-information/urologic-diseases/bedwetting-in-children" },
    ],
  },
  {
    slug: "how-to-handle-toddler-tantrums",
    title: "How to Handle Toddler Tantrums: Why They Happen and What Really Helps",
    seoTitle: "How to Handle Toddler Tantrums: What Really Helps",
    description: "Why toddlers have tantrums, how to prevent them, what to do during and after a tantrum (including in public), and the signs tantrums may need extra support.",
    keyword: "how to handle toddler tantrums",
    keywords: ["how to handle toddler tantrums", "toddler tantrums", "how to stop temper tantrums", "tantrums in public", "terrible twos", "when are tantrums not normal"],
    published: "2026-11-24", updated: "2026-11-24", readMinutes: 8, tag: "Toddler behavior",
    cover: { image: "/blog/toddler-tantrums.jpg", alt: "Two young children shouting and pulling on the same teddy bear", fit: "contain", fill: "#ffffff", tint: "#ffffff", tint2: "#dceef2", emoji: ["1f620", "1f60c"] },
    intro: [
      "The wrong color cup. A banana that broke in half. Being told it is time to leave the park. For toddlers, small disappointments can trigger huge explosions of crying, kicking and screaming, often in the middle of the supermarket.",
      "Tantrums are a normal part of early childhood, and they do not mean you are doing anything wrong. This guide explains why toddlers have tantrums, how to prevent many of them, and what to do during and after one, so they become shorter and less frequent.",
    ],
    sections: [
      {
        h2: "Why do toddlers have tantrums?",
        list: [
          "Big feelings, small skills: toddlers feel frustration, anger and disappointment strongly but cannot yet calm themselves down.",
          "Limited words: a toddler who cannot say “I wanted to pour it myself” may show it by screaming instead.",
          "Wanting independence: toddlers want to do things themselves, but often cannot yet.",
          "Tiredness and hunger: tantrums are much more likely when a child is tired, hungry or unwell.",
          "Too much going on: busy, noisy places and big changes in routine can overwhelm a small child.",
        ],
        after: [
          "Tantrums are most common between about 1 and 4 years old, often peaking around age 2 to 3, the famous “terrible twos”. They usually become less frequent as language and self-control grow.",
        ],
      },
      {
        h2: "How to prevent tantrums",
        list: [
          "Keep routines predictable, especially for meals, naps and bedtime.",
          "Watch for hunger and tiredness. Pack snacks and avoid errands at nap time.",
          "Give warnings before changes: “Two more slides, then we go home.”",
          "Offer simple choices: “Red cup or blue cup?” “Walk or hop to the car?” Choices give toddlers a sense of control.",
          "Say what your child can do: “You can jump on the floor, not on the sofa.”",
          "Notice and praise calm behavior: “You waited so patiently for your turn!”",
          "Give words for feelings in calm moments: “You look frustrated. That tower keeps falling.”",
        ],
      },
      {
        h2: "What to do during a tantrum",
        list: [
          "Stay calm. Take a breath. Your calm is the most powerful tool you have.",
          "Keep your child safe. Move them away from danger and move breakable things away.",
          "Use few words. Long explanations do not help while your child is upset.",
          "Name the feeling: “You’re really angry that we have to leave.”",
          "Do not give in to the demand that caused the tantrum. If screaming gets the cookie, screaming will happen again.",
          "Stay nearby. Some children want a hug; others need a little space. Let them know you are there when they are ready.",
          "Wait it out. Most tantrums pass within a few minutes.",
        ],
      },
      {
        h2: "Tantrums in public",
        paras: [
          "Public tantrums feel the hardest, but the same rules apply. Focus on your child, not on onlookers; most parents watching have been there too. If you can, move to a quieter spot, such as outside or back to the car, and wait for your child to calm down. Keep shopping trips short when your child is young, and bring a small distraction for queues.",
        ],
      },
      {
        h2: "After the tantrum",
        list: [
          "Reconnect with a hug or a calm word. Your child needs to know you still love them.",
          "Keep it short. There is no need for a lecture.",
          "If something was thrown or broken, help your child help put it right.",
          "Later, when calm, practice the words they can use next time: “I’m mad!”, “Help please!”, “Stop!”",
        ],
      },
      {
        h2: "Time-outs, consequences and spanking",
        paras: [
          "A short, calm time-out (often about one minute per year of age) can help some children over 2 to reset, especially after hitting or throwing. Keep it calm and predictable, not angry. The American Academy of Pediatrics advises against spanking and harsh punishment, which can increase aggression and do not teach children how to handle feelings.",
        ],
      },
      {
        h2: "Tantrum or meltdown?",
        paras: [
          "Some children, including many autistic children, have meltdowns: an overwhelmed reaction to sensory overload or stress, rather than a reaction to not getting something. Meltdowns need a different response, focused on reducing overload and helping the child feel safe. See our guide to autism meltdowns vs tantrums.",
        ],
      },
      {
        h2: "When to talk to a doctor",
        list: [
          "Tantrums are very frequent, such as several times a day, or often last longer than about 25 minutes.",
          "Your child hurts themselves or others during tantrums.",
          "Tantrums are getting worse after age 4, or continue often into school age.",
          "Your child has trouble calming down even with help.",
          "There are other concerns about speech, development, sleep or behavior.",
        ],
      },
    ],
    faqs: [
      ["What is the best way to handle a toddler tantrum?", "Stay calm, keep your child safe, use few words, name the feeling, do not give in to the demand that caused it, stay nearby and reconnect afterwards."],
      ["At what age do tantrums stop?", "Tantrums usually peak around ages 2 to 3 and become much less frequent by age 4 or 5, as children develop language and self-control."],
      ["Should I ignore a tantrum?", "You can ignore attention-seeking behaviors like whining while staying calm and nearby, but never ignore a child who is unsafe or truly distressed."],
      ["How do I handle tantrums in public?", "Focus on your child, move to a quieter place if possible, stay calm and wait for the tantrum to pass. Keep trips short and plan around naps and meals."],
      ["When are tantrums not normal?", "Talk to a doctor if tantrums are very frequent, very long, involve hurting themselves or others, are getting worse after age 4, or come with other developmental concerns."],
    ],
    products: [
      { label: "First–then boards and token economy kits", href: "/shop" },
      { label: "Angel Talk: bilingual speech & AAC app", href: "/apps/angel-talk" },
    ],
    sources: [
      { label: "HealthyChildren.org: Temper tantrums", href: "https://www.healthychildren.org/English/family-life/family-dynamics/communication-discipline/Pages/Temper-Tantrums.aspx" },
      { label: "CDC: Positive parenting tips for toddlers", href: "https://www.cdc.gov/child-development/positive-parenting-tips/toddlers-1-2-years.html" },
    ],
  },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);

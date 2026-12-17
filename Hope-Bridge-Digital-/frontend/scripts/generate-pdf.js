const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

function sanitize(text) {
  return text
    .replace(/→/g, '->')
    .replace(/🗣️/g, '[Talk]')
    .replace(/🌱/g, '[Seed]')
    .replace(/🎯/g, '[Target]')
    .replace(/🤝/g, '[Handshake]')
    .replace(/😇/g, '[Angel]')
    .replace(/🔤/g, '[ABC]')
    .replace(/🦉/g, '[Owl]')
    .replace(/✅/g, '[Yes]')
    .replace(/❌/g, '[No]')
    .replace(/⚠️/g, '[Partial]')
    .replace(/…/g, '...')
    .replace(/–/g, '-')
    .replace(/"/g, '"')
    .replace(/"/g, '"')
    .replace(/'/g, "'")
    .replace(/'/g, "'")
    .replace(/•/g, '-')
    .replace(/×/g, 'x');
}

async function generatePDF() {
  const pdfDoc = await PDFDocument.create();
  const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 50;
  const contentWidth = pageWidth - 2 * margin;
  let y = pageHeight - margin;
  
  function addPage() {
    const page = pdfDoc.addPage([pageWidth, pageHeight]);
    y = pageHeight - margin;
    return page;
  }
  
  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  
  function drawText(text, options = {}) {
    const {
      font = helvetica,
      size = 10,
      color = rgb(0, 0, 0),
      x = margin,
      maxWidth = contentWidth,
      lineHeight = 1.4,
      bold = false
    } = options;
    
    const sanitizedText = sanitize(text);
    const lines = wrapText(sanitizedText, maxWidth, font, size);
    
    for (const line of lines) {
      if (y < margin + size) {
        page = addPage();
      }
      page.drawText(line, { x, y, size, font: bold ? helveticaBold : font, color });
      y -= size * lineHeight;
    }
    return lines.length;
  }
  
  function wrapText(text, maxWidth, font, size) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';
    
    for (const word of words) {
      const testLine = currentLine + (currentLine ? ' ' : '') + word;
      const width = font.widthOfTextAtSize(testLine, size);
      if (width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
  }
  
  function drawHeading(text, level = 1) {
    const sizes = { 1: 24, 2: 20, 3: 16, 4: 14 };
    const colors = { 1: rgb(0.1, 0.2, 0.4), 2: rgb(0.2, 0.3, 0.5), 3: rgb(0.3, 0.4, 0.6), 4: rgb(0.4, 0.5, 0.7) };
    const spacings = { 1: 20, 2: 15, 3: 10, 4: 8 };
    
    y -= spacings[level];
    drawText(text, { font: helveticaBold, size: sizes[level], color: colors[level], bold: true });
    y -= 5;
  }
  
  function drawBullet(text, indent = 20) {
    drawText(`• ${text}`, { x: margin + indent, size: 10 });
  }
  
  function drawTable(headers, rows, colWidths) {
    const rowHeight = 20;
    const headerHeight = 25;
    
    if (y < margin + headerHeight + rowHeight * 2) {
      page = addPage();
    }
    
    // Draw header
    let x = margin;
      for (let i = 0; i < headers.length; i++) {
        page.drawRectangle({ x, y: y - headerHeight, width: colWidths[i], height: headerHeight, color: rgb(0.1, 0.2, 0.4) });
        page.drawText(sanitize(headers[i]), { x: x + 5, y: y - headerHeight + 5, size: 9, font: helveticaBold, color: rgb(1, 1, 1) });
        x += colWidths[i];
      }
    y -= headerHeight;
    
    // Draw rows
    for (let r = 0; r < rows.length; r++) {
      if (y < margin + rowHeight) {
        page = addPage();
        // Redraw header on new page
        x = margin;
        for (let i = 0; i < headers.length; i++) {
          page.drawRectangle({ x, y: y - headerHeight, width: colWidths[i], height: headerHeight, color: rgb(0.1, 0.2, 0.4) });
          page.drawText(headers[i], { x: x + 5, y: y - headerHeight + 5, size: 9, font: helveticaBold, color: rgb(1, 1, 1) });
          x += colWidths[i];
        }
        y -= headerHeight;
      }
      
      x = margin;
      const bgColor = r % 2 === 0 ? rgb(0.95, 0.95, 0.98) : rgb(1, 1, 1);
        for (let i = 0; i < rows[r].length; i++) {
          page.drawRectangle({ x, y: y - rowHeight, width: colWidths[i], height: rowHeight, color: bgColor });
          const cellText = sanitize(rows[r][i]);
          const lines = wrapText(cellText, colWidths[i] - 10, helvetica, 8);
        let lineY = y - rowHeight + 5;
        for (const line of lines.slice(0, 2)) { // Max 2 lines per cell
          page.drawText(line, { x: x + 5, y: lineY, size: 8, font: helvetica, color: rgb(0, 0, 0) });
          lineY -= 10;
        }
        x += colWidths[i];
      }
      y -= rowHeight;
    }
    y -= 10;
  }

  // ============ COVER PAGE ============
  page.drawRectangle({ x: 0, y: 0, width: pageWidth, height: pageHeight, color: rgb(0.05, 0.1, 0.25) });
  
  y = pageHeight / 2 + 100;
  drawText('Hope Bridge Digital', { font: helveticaBold, size: 42, color: rgb(1, 1, 1), x: margin });
  y -= 10;
  drawText('Complete Website Documentation', { font: helvetica, size: 24, color: rgb(0.8, 0.9, 1), x: margin });
  y -= 30;
  drawText('Calm, Family-First Apps for Autistic Children', { font: helvetica, size: 16, color: rgb(0.7, 0.8, 0.95), x: margin });
  drawText('and Children with Speech, Language & Attention Needs', { font: helvetica, size: 16, color: rgb(0.7, 0.8, 0.95), x: margin });
  
  y = pageHeight / 2 - 50;
  drawText('Seven Apps • One Gentle Journey', { font: helveticaBold, size: 18, color: rgb(1, 0.9, 0.5), x: margin });
  y -= 15;
  drawText('English & Arabic • Works Offline • Ad-Free • Sensory-Friendly', { font: helvetica, size: 12, color: rgb(0.8, 0.85, 0.95), x: margin });
  
  y = margin + 50;
  drawText('Generated: December 2026', { font: helvetica, size: 10, color: rgb(0.6, 0.7, 0.8), x: margin });
  drawText('Website: hopebridge.digital (placeholder)', { font: helvetica, size: 10, color: rgb(0.6, 0.7, 0.8), x: margin });

  // ============ TABLE OF CONTENTS ============
  page = addPage();
  drawHeading('Table of Contents', 1);
  const toc = [
    '1. Executive Summary',
    '2. Website Architecture & Technology Stack',
    '3. Homepage Sections',
    '4. Seven Apps - Detailed Overview',
    '   4.1 Angel Talk - AAC Communication',
    '   4.2 BloomLearn - Video Lessons',
    '   4.3 Bloom Focus - Attention Training',
    '   4.4 Nexia Bridge - Therapy Platform',
    '   4.5 Angel Artic - Speech Sound Practice',
    '   4.6 Spell Pals - Spelling & Reading',
    '   4.7 Kids Learning App - School Subjects',
    '5. Additional Website Sections',
    '   5.1 About Page',
    '   5.2 Shop (Books, Printables & Token Economy Kits)',
    '   5.3 Contact & Support',
    '6. Design Principles & Accessibility',
    '7. Technical Implementation Details',
    '8. Deployment & Platform Information'
  ];
  
  for (const item of toc) {
    drawText(item, { size: 11, x: margin + (item.startsWith('   ') ? 20 : 0) });
  }

  // ============ 1. EXECUTIVE SUMMARY ============
  page = addPage();
  drawHeading('1. Executive Summary', 1);
  
  drawText('Hope Bridge Digital is a technology company building calm, family-first apps and learning materials for autistic children and children with speech, language, and attention needs. The website serves as the central hub for all seven apps, providing information, live demos, download links, and a shop for supplementary materials.', { size: 11 });
  y -= 5;
  
  drawHeading('Mission Statement', 2);
  drawText('"A bridge to every child\'s voice." Hope Bridge Digital makes gentle, family-first apps that help autistic children and children with speech, language and attention needs communicate, understand and focus, at home, at school and in therapy.', { size: 11 });
  
  drawHeading('Core Values (Design Principles)', 2);
  const principles = [
    ['Calm by design', 'Soft colours, large targets, no flashing and no clutter. Sensory-friendly options are built in, not bolted on.'],
    ['Predictable and visual', 'Layouts that stay the same, picture-first screens, visual schedules and social stories.'],
    ['The child leads', 'Children tap, speak and play at their own pace. The apps follow the child.'],
    ['Their home language', 'English and Arabic are both first-class languages, with full right-to-left support and two languages on one tile.'],
    ['Grown-ups, together', 'Parent PINs, therapist tools and private messaging keep families, teachers and therapists connected.'],
    ['Private by default', 'Boards and progress stay on the device wherever possible, and grown-up areas are locked behind a PIN or passcode.']
  ];
  
  for (const [title, desc] of principles) {
    drawText(title, { font: helveticaBold, size: 11 });
    drawText(desc, { size: 10, x: margin + 15 });
    y -= 3;
  }

  drawHeading('Key Statistics', 2);
  const stats = [
    ['7', 'Apps, one gentle journey'],
    ['2', 'Languages: English & Arabic'],
    ['8', 'Online platform portals (Nexia Bridge)'],
    ['13+', 'Illustrated books & chapters'],
    ['100%', 'Sensory-friendly & ad-free']
  ];
  drawTable(['Metric', 'Detail'], stats, [80, contentWidth - 80]);

  // ============ 2. TECHNOLOGY STACK ============
  page = addPage();
  drawHeading('2. Website Architecture & Technology Stack', 1);
  
  drawHeading('Frontend Framework', 2);
  drawText('Next.js 15 (App Router) with React 18', { size: 11 });
  drawText('TypeScript for type safety', { size: 11 });
  drawText('Tailwind CSS for styling', { size: 11 });
  drawText('Lucide React for icons', { size: 11 });
  
  drawHeading('Key Libraries & Tools', 2);
  const libs = [
    'pdf-lib - PDF generation',
    'next/dynamic - Code splitting for below-the-fold components',
    'JSON-LD structured data for SEO',
    'Custom components: Reveal (scroll animations), Spotlight, HeroDeviceShowcase',
    'Expo/React Native for mobile apps (Android & iOS)',
    'ARASAAC symbols (CC BY-NC-SA) for communication boards',
    'Microsoft Fluent Emoji 3D (MIT) for hero characters',
    'Global Digital Library for book illustrations'
  ];
  for (const lib of libs) drawBullet(lib);
  
  drawHeading('Project Structure', 2);
  const structure = [
    'frontend/app/ - Next.js App Router pages',
    '  page.tsx - Homepage with all sections',
    '  apps/[slug]/page.tsx - Individual app pages with live demos',
    '  about/page.tsx - About page with FAQ',
    '  shop/ - Shop for books, printables, token kits',
    '  api/ - API routes',
    'frontend/components/ - Reusable UI components',
    '  demos/ - Live interactive demos for each app',
    '  ui.tsx - Core UI primitives (ButtonLink, Container, Section, etc.)',
    'frontend/lib/ - Business logic and data',
    '  apps.ts - Complete app definitions (7 apps, 900+ lines)',
    '  site.ts - Site configuration',
    '  downloads.ts - Download management',
    'frontend/public/ - Static assets (images, emojis, screenshots)',
    'BACKLOG.md - Auto-generated development activity log'
  ];
  for (const item of structure) drawBullet(item);

  // ============ 3. HOMEPAGE SECTIONS ============
  page = addPage();
  drawHeading('3. Homepage Sections', 1);
  
  const homeSections = [
    ['Hero Section', 'Centered headline "A bridge to every child\'s voice" with animated letter flips, dual CTAs (Explore apps, Hear live demo), HeroDeviceShowcase with interactive 3D phone mockups bridging hero and content'],
    ['Marquee Ticker', 'Horizontal scrolling ticker showing languages and audiences served: English, Arabic, Parents, Teachers, Therapists, Schools, Clinics, Families'],
    ['Statistics Bar', '5 animated counters: 7 apps, 2 languages, 8 portals, 13+ books, 100% sensory-friendly'],
    ['Apps Showcase', 'AppShowcase component displaying all 7 apps with cards linking to individual app pages'],
    ['Shop Section', 'Featured books, printables and token economy kits with direct links to shop'],
    ['Benefits Grid (WhyUsBento)', '8 benefits in bento grid: Sensory needs, English & Arabic, Try before download, Works offline, Private & kid-safe, Affordable, Ready in minutes, Home/school/therapy'],
    ['Finder (StartWhere)', 'Interactive guide: "Find the right app for your child" with 8 question-answer pairs linking to apps'],
    ['Approach/Manifesto', '6 design principles displayed as cards with icons'],
    ['Journey Path', 'Visual timeline: Angel Talk → Spell Pals → BloomLearn → Bloom Focus → Nexia Bridge'],
    ['Who We Serve (WhoAccordion)', '4 accordion sections: Children, Parents, Teachers, Therapists with app chips'],
    ['Promise Showcase', '4 interactive promise bubbles: No invented claims, Grown-up areas locked, You stay in control, Always improving'],
    ['Contact Section', 'ContactEnvelope component with decorative background']
  ];
  
  for (const [section, desc] of homeSections) {
    drawText(section, { font: helveticaBold, size: 11 });
    drawText(desc, { size: 10, x: margin + 15 });
    y -= 3;
  }

  // ============ 4. SEVEN APPS DETAILED ============
  page = addPage();
  drawHeading('4. Seven Apps - Detailed Overview', 1);
  
  const apps = [
    {
      slug: 'angel-talk',
      name: 'Angel Talk',
      emoji: '🗣️',
      accent: '#7a5af5',
      tagline: 'A voice for every child.',
      category: 'AAC · Communication',
      summary: 'A gentle AAC app that helps non-verbal and speech-delayed children say what they need, feel and think by tapping pictures that speak out loud.',
      platforms: ['Android', 'iOS'],
      languages: ['English', 'Arabic'],
      highlights: [
        'Picture tiles that speak instantly, plus a sentence builder',
        'Build a whole board with one spoken sentence',
        'Full boards in English and Arabic',
        'Social stories, visual schedule, games and calm tools in one app'
      ],
      audience: [
        'Children with autism (ASD)',
        'Apraxia, speech delay or Down syndrome',
        'Non-verbal children and teens',
        'Parents & families',
        'Special-education teachers & schools',
        'Speech-language therapists',
        'Arabic-speaking families'
      ],
      features: [
        { title: "The child's talk board", items: ['Large picture tiles that speak instantly', 'Sentence Builder strip', 'Whole Phrases mode for gestalt language processors', '"Say It For Me" board', 'Quick Access bar', 'Natural voices with adjustable pitch/speed'] },
        { title: 'Smart verb teaching', items: ['Add a verb once → get all 4 forms', 'Colour-coded form badges', 'Verbs A-Z shelves', 'Edit one form updates others'] },
        { title: 'Build the board by voice', items: ['Say categories/words in one sentence', 'Filler words removed', 'Tolerates speech recognition mistakes', 'Review before save', 'Arabic voice commands'] },
        { title: 'Caregiver space', items: ['Add words by typing, paste, or voice', '~14,800 ARASAAC symbols', 'Picture choices preserved', 'Hide/show without deleting', 'Use counts, backup/restore'] },
        { title: 'Learning, routine & calm', items: ['Read-aloud social stories', 'Visual schedule', 'Learning games', 'Sensory Calmer', 'Emergency Passcard'] },
        { title: 'Parent tools & privacy', items: ['90-second setup', 'Therapy goals & journal', 'Content review queue', 'PIN-protected adult area', 'Offline-first, no forced account'] }
      ],
      steps: [
        'Set up in about 90 seconds',
        'Build the board',
        'Your child talks'
      ],
      comparison: {
        columns: ['', 'Angel Talk', 'Premium AAC apps', 'Free AAC boards'],
        rows: [
          ['Price', 'Affordable, no lock-in', '$250-300, iOS-focused', 'Free'],
          ['Arabic boards', 'Full app and vocabulary', 'Not in most', 'Community translations'],
          ['Two languages on one tile', 'Yes', 'Rare', 'Rare'],
          ['Build board by voice command', 'Yes', 'Manual editing', 'Manual editing'],
          ['Automatic verb forms with badges', 'Yes', 'Mostly manual', 'No'],
          ['Stories, schedule, games, calm tools', 'All included', 'Usually separate apps', 'No'],
          ['90-second personalised setup', 'Yes', 'Long setup', 'No'],
          ['Works offline', 'Core board', 'Yes', 'Mostly online']
        ]
      },
      why: [
        'Built for Arabic-speaking families',
        'Faster to set up',
        'Teaches language, not just requests',
        'One app instead of five',
        'Gentle and child-friendly',
        'Caregivers stay in control'
      ],
      extras: 'AngelExtras component with additional screenshots and details'
    },
    {
      slug: 'bloomlearn',
      name: 'BloomLearn',
      emoji: '🌱',
      accent: '#18a57b',
      tagline: 'Every chapter, one calm video at a time.',
      category: 'Video lessons · Science, Math & English',
      summary: 'BloomLearn teaches school chapters through short, calm video lessons. Each video is split into small stages with English and Arabic captions, key words and a question at the end.',
      platforms: ['Android', 'iOS'],
      languages: ['English', 'Arabic'],
      highlights: [
        'Video lessons for Science, Math and English, chapter by chapter',
        'Every video split into short stages a child can replay',
        'English and Arabic captions and narration',
        'Check-your-understanding question after every lesson'
      ],
      audience: [
        'Young children (ages 4-10)',
        'Autistic children & children with learning needs',
        'Arabic- and English-speaking families',
        'Primary teachers (Grades 1-5)',
        'Special-education teachers & therapists',
        'Parents'
      ],
      features: [
        { title: 'Chapter video lessons', items: ['Short narrated videos per chapter', 'Calm animation, one idea at a time', 'Pause, replay, jump to any stage', 'Full-screen for classroom projectors'] },
        { title: 'Learning in stages', items: ['Each video split into short stages', 'Every stage teaches one key word', 'Stage list shows progress', 'Key words collect as lesson progresses'] },
        { title: 'Science, Math & English', items: ['Science: 13 Grade 3 chapters', 'Math: numbers, adding, shapes', 'English: letter sounds, colours, position words', 'Organised by subject, grade, chapter, lesson'] },
        { title: 'Check understanding', items: ['Short question after every lesson', 'Gentle feedback: try again', 'Replay lesson or move on'] },
        { title: 'Picture Talk', items: ['Say/type sentence → see it drawn', 'Understands colours, numbers, positions', 'Visual maths: objects drawn to count'] },
        { title: 'Calm, safe and private', items: ['Calm pacing, soft colours, no flashing', 'English & Arabic with RTL', 'Parent passcode protects settings', 'No ads, progress on device'] }
      ],
      steps: [
        'Choose a chapter',
        'Watch it in stages',
        'Answer and move on'
      ],
      comparison: {
        columns: ['', 'BloomLearn', 'General video apps', 'Kids\' learning apps'],
        rows: [
          ['Lessons follow school chapters', 'Science, Math & English', 'No', 'Varies'],
          ['Short replayable stages', 'Yes', 'One long video', 'Some'],
          ['English & Arabic captions', 'Yes', 'Varies', 'Few'],
          ['Question after every lesson', 'Yes', 'No', 'Yes'],
          ['Calm pacing for autistic learners', 'Yes', 'No', 'Varies'],
          ['Ad-free', 'Yes', 'Often has ads', 'Varies']
        ]
      },
      why: [
        'Learning, not just watching',
        'Follows the school chapter',
        'Made for calm attention',
        'English and Arabic',
        'In class and at home',
        'Safe and private'
      ],
      faq: [
        { q: 'How does BloomLearn teach a chapter?', a: 'Each chapter has short video lessons split into stages with narration, captions, and a question at the end.' },
        { q: 'Which subjects and grades?', a: 'Science, Math, English for primary grades. Science includes 13 Grade 3 chapters.' },
        { q: 'Arabic captions?', a: 'Yes, captions and narration in English and Arabic.' },
        { q: 'Classroom use?', a: 'Yes, full screen on projector, pause/replay at any stage.' },
        { q: 'Suitable for autistic children?', a: 'Designed for calm attention: slow pacing, soft colours, no flashing, clear captions, replayable stages.' },
        { q: 'Safe for children?', a: 'No ads, parent passcode, progress on device.' }
      ],
      extras: 'BloomSteps (how lesson works) + BloomChapters (13 Science chapters + Math/English)'
    },
    {
      slug: 'bloom-focus',
      name: 'Bloom Focus',
      emoji: '🎯',
      accent: '#ef7d4f',
      tagline: 'Little minds. Big focus.',
      category: 'Attention training · Therapy support',
      summary: 'Playful attention training that adapts to every child, guided by their therapist and practised at home with their favourite heroes.',
      platforms: ['Android', 'iOS'],
      languages: ['English', 'Arabic'],
      highlights: [
        '15 adaptive focus games training 12+ attention skills',
        '40 heroes in 8 worlds cheer every win',
        'Therapist Activity Builder and Game Studio',
        'Feelings check-in and Calm Corner before every session'
      ],
      audience: [
        'Children (about 4-12)',
        'Parents',
        'Therapists',
        'Clinics'
      ],
      features: [
        { title: 'Always just right', items: ['Steps up above 85% accuracy, back below 65%', 'Separate difficulty ladders', 'Session length adapts to child\'s day', 'Calm mode: gentler visuals'] },
        { title: 'Their favourite hero', items: ['Pick up to 3 heroes from 40 in 8 worlds', 'Heroes say hello by name', 'Make your own hero from photo', 'Scene strength: Off/Subtle/Bold'] },
        { title: 'Game Studio', items: ['Make a game in 4 steps', 'Picture puzzle, word search, worksheet, find it, remember order, listen for it', 'Upload own images'] },
        { title: 'Private messaging', items: ['One-to-one threads per child', 'Photos, screenshots, voice notes, documents', 'Therapy cards, quick replies, read ticks', 'Real names on both sides'] },
        { title: 'Feelings first', items: ['Every session begins with feelings check-in', 'Calm Corner offered for tough days', 'Therapists see check-ins'] },
        { title: 'Progress everyone understands', items: ['Skill-by-skill progress in plain language', 'Session history with dates', 'Streaks and stars for child', 'Insights and trends for therapist'] }
      ],
      steps: [
        'The therapist sets the plan',
        'The child plays at home',
        'Everyone sees progress'
      ],
      comparison: {
        columns: ['', 'For children', 'For parents', 'For therapists'],
        rows: [
          ['Start', 'Feelings check-in with 3D faces', 'One "Let\'s go!" button', 'Today dashboard'],
          ['Daily use', '4 focus games with hero buddy', 'Activities appear automatically', 'Activity Builder & Game Studio'],
          ['Reward & care', 'Fun Zone and Calm Corner', 'Plain-language progress & streaks', 'Personalised suggestions'],
          ['Staying connected', 'Stars, streaks, confetti', 'Private messaging with therapist', 'Insights & secure messaging']
        ]
      },
      why: [
        'Practice beyond the clinic',
        'Adapts to every child',
        'Everyone in one place',
        'Kid-safe',
        'Sensory-friendly',
        'Your data stays yours'
      ],
      faq: [
        { q: 'What ages?', a: 'Children aged about 4 to 12. Each game adapts to the child\'s level.' },
        { q: 'Need a therapist?', a: 'Works best connected to a therapist. Families can also follow built-in daily training.' },
        { q: 'Session length?', a: 'About 4-10 minutes a day.' },
        { q: 'Hard day?', a: 'Feelings check-in first. Calm Corner offered. Calm mode makes games gentler.' },
        { q: 'Own character?', a: 'Choose up to 3 heroes from 40, or make own from photo.' },
        { q: 'Therapists make games?', a: 'Yes, Game Studio creates puzzles, word searches, worksheets in 4 steps with own images.' },
        { q: 'Messaging private?', a: 'Yes, one-to-one between family and therapist about one child.' },
        { q: 'Medical treatment?', a: 'No. Supports therapy and home practice. Does not diagnose or treat.' }
      ],
      extras: 'HeroWorlds (8 worlds, 40 heroes) + FocusGames (15 games, 12+ skills)'
    },
    {
      slug: 'nexia-bridge',
      name: 'Nexia Bridge',
      emoji: '🤝',
      accent: '#4f46e5',
      tagline: 'One child. One team. One shared picture.',
      category: 'Therapy & education platform',
      summary: 'A therapy and education platform for autistic children where the parent, therapists, teachers and supervisor all work on one shared picture of the child, each in their own portal.',
      platforms: ['Android', 'iOS'],
      languages: ['English', 'Arabic'],
      highlights: [
        'Eight portals: parent, behavior, speech, OT, remedial, teacher, supervisor, admin',
        'The therapist\'s Plan decides which tools and datasheets appear on Today',
        'WhatsApp-style family chat and home tasks between parents and therapists',
        'English and Arabic, with full right-to-left layout'
      ],
      audience: [
        'Parents & caregivers',
        'Behavior (ABA) therapists',
        'Speech therapists (SLP)',
        'Occupational therapists',
        'Remedial & classroom teachers',
        'Clinical supervisors',
        'Centres & administrators'
      ],
      features: [
        { title: 'One child, one team', items: ['Everyone shares one record', 'Parent, therapists, teachers, supervisor see same picture', 'Child switcher in header', 'Supervisors can request team changes'] },
        { title: 'The Plan drives the tools', items: ['Therapists choose goals/tools in Plan', 'Today shows only those tools/datasheets', 'Targets with mastery levels and graphs', 'Speech exercises and OT tools'] },
        { title: 'Family chat & home tasks', items: ['WhatsApp-style chat parent-therapist', 'Read marks, small attachments', 'Therapists set home tasks', 'Colleague-only messages never sent to parents'] },
        { title: 'Notes & dictation', items: ['SOAP-style session notes with archive', 'Type or dictate in browser', 'Session summaries saved from Today', 'Supervisors review and send feedback'] },
        { title: 'Everyone sees only their part', items: ['One portal per role', 'Parents never see raw clinical logs', 'Admins see counts/summaries only', 'Parents decide who sees their child'] },
        { title: 'For centres & supervisors', items: ['Review queue for goals/sessions', 'Staff observation, feedback, reports', 'Cases, centres, team transfers', 'Invoice records and audit log'] }
      ],
      steps: [
        'The parent checks in',
        'The therapist plans and runs',
        'The supervisor reviews'
      ],
      comparison: {
        columns: ['', 'Parent', 'Therapist/Teacher', 'Supervisor', 'Administrator'],
        rows: [
          ['Targets and goals', 'Read', 'Read & write', 'Read & write', 'Read'],
          ['Session summaries', 'Read', 'Read & write', 'Read & review', 'Summary only'],
          ['Home tasks', 'Read, tick off, add note', 'Read & write', 'Read', 'Completion status'],
          ['ABC events', 'No', 'Read & write', 'Read', 'No'],
          ['Behavior plan (BIP)', 'Read (not draft)', 'Read & write', 'Read', 'Status'],
          ['Messages', 'Family messages', 'Read & write', 'Read', 'No'],
          ['Case notes & observations', 'No', 'Staff only', 'Staff only', 'No'],
          ['Accounts, centres, billing', 'No', 'No', 'No', 'Yes']
        ]
      },
      why: [
        'One shared picture',
        'Right tools for each role',
        'Parents stay in the loop',
        'Built for therapy teams',
        'English and Arabic',
        'Privacy by role'
      ],
      faq: [
        { q: 'Who is it for?', a: 'Therapy and education teams: parents, behavior/speech/OT therapists, remedial/classroom teachers, supervisors, admins.' },
        { q: 'Can parent see clinical notes?', a: 'No. Parents see progress, targets, sessions, home practice, family messages. Case notes, observations, ABC events stay with staff.' },
        { q: 'Can admin read messages/notes?', a: 'No. Admins manage accounts, centres, cases, invoices. See counts/summaries only.' },
        { q: 'Languages?', a: 'English and Arabic. Arabic switches layout to RTL.' },
        { q: 'Takes payments?', a: 'No. Billing records invoices (draft, issued, paid, void) but does not take payments.' },
        { q: 'Child mode?', a: 'Yes. Child Mode is full-screen, large-button schedule with button back to adult portal.' }
      ],
      extras: 'NexiaPortals component showing all 8 portals with descriptions'
    },
    {
      slug: 'angel-artic',
      name: 'Angel Artic',
      emoji: '😇',
      accent: '#ff6b57',
      tagline: 'Speak. Play. Shine.',
      category: 'Speech sound practice',
      summary: 'Gentle speech sound practice for children aged 3 to 8, with a five-minute daily routine that parents can follow and share with a therapist.',
      platforms: ['Android', 'iOS'],
      languages: ['English', 'Arabic', 'Urdu', 'Spanish'],
      highlights: [
        'A ladder from sound to story, so a child is never pushed too far',
        'Watch-the-mouth guide for lips, teeth and tongue',
        'Gentle feedback: silence never earns a score and effort is always praised',
        'Free, no ads, no child accounts, works offline'
      ],
      audience: [
        'Children with speech sound delays',
        'Childhood apraxia of speech',
        'Down syndrome or autism',
        'Any child with tricky sounds',
        'Parents & families',
        'Speech-language pathologists'
      ],
      features: [
        { title: 'The practice ladder', items: ['Sounds grouped early to later', 'Sound → Syllables → Words → Phrases → Sentences → Story', 'Each word at start, middle, end', 'Target sound highlighted', 'One big Continue button'] },
        { title: 'Listen, watch, then say it', items: ['Clear voice says word, slow option', 'Animation shows lips, teeth, tongue', 'Simple cues: "Teeth close together", "Voice OFF"', 'My Turn: child taps mic and says word'] },
        { title: 'Gentle feedback', items: ['Checks child made a sound first', 'Silence never earns a score', 'Quiet/short try gets kind "try again"', 'Child can never lose progress: XP never spent'] },
        { title: 'Play and rewards', items: ['Stars, stickers, daily mission', 'Adventure map (Sunny Meadow, Rainbow River...)', 'Calm rewards that don\'t overstimulate'] },
        { title: 'Talk with pictures', items: ['Talk board for when child needs voice now', 'Tap pictures (I + want + drink) → Speak', 'Core words, actions, feelings, food', 'English and Arabic voices'] },
        { title: 'Private by design', items: ['No ads, no tracking, no chat, no child accounts', 'Recordings and scores stay on device', 'Parental gate for external links', 'Free, no purchases, no subscription'] }
      ],
      steps: [
        'Pick a sound',
        'Listen and watch',
        'Say it and shine'
      ],
      comparison: {
        columns: ['You can', 'How it helps'],
        rows: [
          ['See accuracy for last 14 days', 'Spot progress and tricky days'],
          ['See mastery per sound', 'Know which sounds are new/improving/secure'],
          ['See tries with no sound heard', 'Tell low effort apart from real mistakes'],
          ['Add custom words with photo/voice', 'Practise words that matter at home'],
          ['Compare before/after recordings', 'Hear the difference over time'],
          ['Export PDF report', 'Share with speech-language pathologist'],
          ['Follow an age plan', 'Content for ages 3-4, 5-6, 7-8']
        ]
      },
      why: [
        'Small steps, never too hard',
        'No reading needed',
        'Honest feedback',
        'Private by design',
        'Works offline',
        'Completely free'
      ],
      faq: [
        { q: 'What ages?', a: 'Children aged 3 to 8. Age plan offers content for 3-4, 5-6, 7-8.' },
        { q: 'Does child need to read?', a: 'No. Every step led by pictures and clear voice.' },
        { q: 'Is it free?', a: 'Yes. No ads, purchases, or subscription.' },
        { q: 'Where do recordings go?', a: 'Recordings and scores stay on your device. No child accounts.' },
        { q: 'Share progress with therapist?', a: 'Yes. Parents tab (behind PIN) exports PDF report for SLP.' },
        { q: 'Which languages?', a: 'Screens available in English, Arabic, Urdu, Spanish.' }
      ],
      extras: 'Screenshots showcase with hero image'
    },
    {
      slug: 'spell-pals',
      name: 'Spell Pals',
      emoji: '🔤',
      accent: '#3d7bf0',
      tagline: 'Fun spelling and reading for ages 4 to 9.',
      category: 'Spelling & reading',
      summary: 'Fun spelling and reading for children aged 4 to 9, with two friendly guides, 7 games and 30 picture stories. No ads, no accounts, no tracking.',
      platforms: ['Android', 'iOS'],
      languages: ['English'],
      highlights: [
        '7 spelling games with 332 words, each with a picture',
        '30 read-aloud picture stories, including a personal story that stars your child',
        'An adventure map with 5 worlds, stars and stickers',
        'No ads, no accounts, no tracking, no timers, works offline'
      ],
      audience: [
        'Children aged 4 to 9',
        'Early readers',
        'Children who need extra practice',
        'Parents & families',
        'Teachers & tutors'
      ],
      features: [
        { title: 'Made for your child\'s level', items: ['Short setup: name, age (4-9), buddy, daily goal', '5 levels: Seedling to Spelling Champion', 'Auto-level: 80%+ over 8 answers moves up', 'Never drifts more than 1 level from age start', 'Grown-ups can turn off auto-level'] },
        { title: '7 games', items: ['Spell the Word: tap letters in order', 'Pick the Letter, Sound Out, Fill the Vowel', 'Match the Picture and Rhyme Time', 'Memory Match: flip cards, find pairs', 'Games get harder with level'] },
        { title: '30 picture stories', items: ['6 stories per level: 5 written + 1 personal', 'Picture on every page', 'Read to me: each word lights up', '2-3 questions per story with picture answers', 'Missed words feed back into spelling games'] },
        { title: 'Adventure map & rewards', items: ['5 worlds, one per level', 'Characters: Benny Bunny, Pippin Duckling, Rosie Fox', 'Boss stages', 'Stars and stickers across games and stories'] },
        { title: 'Kind by design', items: ['Happy sounds cheer every right answer', 'Wrong answers: gentle "Try again!" with hint', 'No timers, no penalties', 'Bedtime mode with soft lavender look'] },
        { title: 'Grown-ups area & privacy', items: ['PIN-protected weekly summary, Star Words, settings', 'No ads, no accounts, no tracking', 'Progress stays on device', 'No camera/mic/location, works offline'] }
      ],
      steps: [
        'Set up once',
        'Play and read',
        'Watch them grow'
      ],
      comparison: {
        columns: ['', 'What you get'],
        rows: [
          ['Ages', '4-9'],
          ['Games', '7'],
          ['Picture stories', '30'],
          ['Words with pictures', '332'],
          ['Levels', '5: Seedling to Spelling Champion'],
          ['Ads, accounts, tracking', 'None. Progress on device']
        ]
      },
      why: [
        'Right level automatically',
        'Tricky words come back',
        'Stories that star your child',
        'No pressure',
        'Private by design',
        'Works offline'
      ],
      faq: [
        { q: 'What ages?', a: 'Children aged 4 to 9. Age sets starting level.' },
        { q: 'Need an account?', a: 'No. No accounts or sign-in. Progress stays on device.' },
        { q: 'Ads or timers?', a: 'No ads, no timers. Wrong answers get gentle hint.' },
        { q: 'Add own words?', a: 'Yes. PIN-protected grown-ups area has Star Words.' },
        { q: 'Works offline?', a: 'Yes. Works without internet.' }
      ],
      extras: 'Screenshots showcase (home, Spell the Word, story, adventure map)'
    },
    {
      slug: 'kids-learning',
      name: 'Kids Learning App',
      emoji: '🦉',
      accent: '#6d5de8',
      tagline: 'English, Maths and Science through friendly games.',
      category: 'School subjects · Years 1-6',
      summary: 'English, Maths and Science through four friendly games and a Daily Mission, for children in Years 1 to 6. Every question can be read aloud, with no ads, chat, accounts or tracking.',
      platforms: ['Android', 'iOS'],
      languages: ['English'],
      highlights: [
        '3 subjects across 6 school years, Year 1 to Year 6 (ages 5 to 11)',
        '4 games plus a Daily Mission, with a Hear it button on every question',
        '60+ buddy characters, 8 favourites, or make your own',
        'No ads, chat, accounts or tracking, and it works offline'
      ],
      audience: [
        'Children in Years 1 to 6',
        'Early and reluctant readers',
        'Children who dislike pressure',
        'Parents & families',
        'Teachers & tutors'
      ],
      features: [
        { title: 'English, Maths & Science', items: ['Three islands, one per subject', 'Year 1: sounds and counting', 'Year 6: fractions, ratio, algebra, evolution, circulatory system', 'Textbook-style pictures, step-by-step Maths visuals'] },
        { title: 'Four games and a Daily Mission', items: ['Balloon Pop: tap balloon with right answer', 'Rescue Quiz: answer to free buddy step by step', 'Match It: match picture/word to answer', 'Quick Quiz: six questions, four big answers', 'Daily Mission: six questions mixing all subjects'] },
        { title: 'Read aloud & examples', items: ['Hear it button on every question', 'Example button with real-life picture and "why"', 'Example never gives answer away'] },
        { title: 'Gentle rewards', items: ['Stars, coins, 12 stickers to collect', 'Daily streak builds habit', 'Rewards only earned, never lost', 'Gentle encouragement on wrong answers'] },
        { title: 'Pick a buddy', items: ['60+ buddies in 6 groups', 'Animals, super heroes, fantasy, space/robots, helpers, dinosaurs/dragons', '8 favourites, or make your own', 'Light and dark themes'] },
        { title: 'Grown-ups area & privacy', items: ['4-digit PIN protects progress, custom questions, Change player, Reset', 'Add custom questions with optional pictures', 'No ads, chat, accounts, tracking', 'Progress, profile, custom questions on device'] }
      ],
      steps: [
        'Tap Play now',
        'Pick an island',
        'Play and collect'
      ],
      comparison: {
        columns: ['', 'What you get'],
        rows: [
          ['Subjects', 'English, Maths, Science'],
          ['School years', '6: Year 1 to Year 6 (ages 5-11)'],
          ['Games', '4 plus Daily Mission'],
          ['Buddy characters', '60+ or make your own'],
          ['Rewards', 'Stars, coins, 12 stickers, never lost'],
          ['Ads, chat, accounts, tracking', 'None. Progress on device']
        ]
      },
      why: [
        'Matched to the school year',
        'Read aloud',
        'No pressure',
        'Makes learning feel like play',
        'Parents stay in the loop',
        'Private by design'
      ],
      faq: [
        { q: 'What ages and years?', a: 'Children in Years 1 to 6, roughly ages 5 to 11.' },
        { q: 'Need an account?', a: 'No. Tap Play now to start. Player profile with name and buddy is optional.' },
        { q: 'Questions read aloud?', a: 'Yes. Every question has a Hear it button.' },
        { q: 'Timer or fail screen?', a: 'No. Stars, coins, stickers only earned, never lost.' },
        { q: 'Where is progress stored?', a: 'On device only. Parents can delete via Parent > Reset or uninstall.' },
        { q: 'Add own questions?', a: 'Yes. PIN-protected Parent area allows custom questions with pictures.' }
      ],
      extras: 'Screenshots showcase (welcome, home, games, rewards)'
    }
  ];
  
  for (const app of apps) {
    if (y < margin + 100) page = addPage();
    
    drawHeading(`${app.emoji} ${app.name}`, 2);
    drawText(`${app.tagline}`, { font: helveticaBold, size: 12, color: rgb(0.2, 0.3, 0.5) });
    drawText(`Category: ${app.category}`, { size: 10 });
    drawText(`Platforms: ${app.platforms.join(', ')}`, { size: 10 });
    drawText(`Languages: ${app.languages.join(', ')}`, { size: 10 });
    y -= 5;
    
    drawText(app.summary, { size: 10 });
    y -= 5;
    
    drawHeading('Highlights', 3);
    for (const h of app.highlights) drawBullet(h);
    
    drawHeading('Target Audiences', 3);
    for (const a of app.audience) drawBullet(a);
    
    drawHeading('Features', 3);
    for (const f of app.features) {
      drawText(f.title, { font: helveticaBold, size: 10 });
      for (const item of f.items) drawBullet(item, 30);
    }
    
    drawHeading('How It Works (Steps)', 3);
    for (let i = 0; i < app.steps.length; i++) {
      drawText(`${i+1}. ${app.steps[i]}`, { size: 10 });
    }
    
    drawHeading('Comparison', 3);
    drawTable(app.comparison.columns, app.comparison.rows, 
      app.comparison.columns.map(() => contentWidth / app.comparison.columns.length));
    
    drawHeading('Why Choose This App', 3);
    for (const w of app.why) drawBullet(w);
    
    if (app.faq) {
      drawHeading('FAQ', 3);
      for (const f of app.faq) {
        drawText(`Q: ${f.q}`, { font: helveticaBold, size: 10 });
        drawText(`A: ${f.a}`, { size: 10, x: margin + 15 });
        y -= 3;
      }
    }
    
    if (app.extras) {
      drawHeading('Additional Content on App Page', 3);
      drawBullet(app.extras);
    }
    
    y -= 10;
  }

  // ============ 5. ADDITIONAL SECTIONS ============
  page = addPage();
  drawHeading('5. Additional Website Sections', 1);
  
  drawHeading('5.1 About Page', 2);
  drawText('The About page (/about) includes:', { size: 11 });
  drawBullet('Company description and tagline');
  drawBullet('Grid of all 7 apps with links to individual app pages');
  drawBullet('Link to shop for books, printables, and token economy kits');
  drawBullet('FAQ section with 6 common questions');
  drawBullet('Contact information (email and link to contact form)');
  drawBullet('JSON-LD structured data for AboutPage and FAQPage');
  
  drawHeading('5.2 Shop', 2);
  drawText('The shop (/shop) offers:', { size: 11 });
  drawBullet('Interactive e-books (grammar, language)');
  drawBullet('Print-and-play printables');
  drawBullet('Token economy kits for positive routines');
  drawBullet('Bundles combining multiple products');
  drawBullet('Secure PayPal payment integration');
  drawBullet('Instant download after payment');
  drawBullet('Featured on homepage with 4-item limit');
  
  drawHeading('5.3 Contact & Support', 2);
  drawText('Contact section on homepage (#contact) includes:', { size: 11 });
  drawBullet('ContactEnvelope component with decorative background');
  drawBullet('Contact form for inquiries');
  drawBullet('Email link: mailto:hello@hopebridge.digital (from site config)');
  drawBullet('Links to social media and app stores (via StoreBadges component)');

  // ============ 6. DESIGN PRINCIPLES ============
  page = addPage();
  drawHeading('6. Design Principles & Accessibility', 1);
  
  drawHeading('Sensory-Friendly Design', 2);
  const sensory = [
    'Calm colour palette: soft blues, greens, warm accents - no harsh contrasts',
    'Large touch targets: minimum 44x44pt, generous spacing',
    'No flashing animations or auto-playing media',
    'Reduced motion support: respects prefers-reduced-motion',
    'Calm mode options in apps (Bloom Focus, Angel Talk)',
    'Bedtime mode with lavender theme (Spell Pals)',
    'Scene strength controls: Off / Subtle / Bold (Bloom Focus)',
    'Predictable layouts that stay consistent across screens'
  ];
  for (const s of sensory) drawBullet(s);
  
  drawHeading('Accessibility Features', 2);
  const a11y = [
    'Full RTL support for Arabic (layout, text direction, icons)',
    'English and Arabic on same tile (bilingual labels)',
    'Screen reader support with semantic HTML and ARIA labels',
    'Keyboard navigation throughout',
    'High contrast mode support',
    'Scalable text (rem units, respects browser zoom)',
    'Alt text for all images and decorative elements marked aria-hidden',
    'Focus indicators on all interactive elements',
    'Voice commands for board building (Angel Talk)',
    'Read-aloud on every question (Kids Learning, BloomLearn, Spell Pals)'
  ];
  for (const a of a11y) drawBullet(a);
  
  drawHeading('Privacy by Design', 2);
  const privacy = [
    'No forced accounts - apps work offline-first',
    'Data stored locally on device',
    'Parent PIN protects all adult areas',
    'No tracking, analytics, or third-party data collection',
    'No ads in any app',
    'Recordings and progress never leave device without explicit export',
    'Parental gate for any external links',
    'Role-based access control (Nexia Bridge): parents never see clinical logs'
  ];
  for (const p of privacy) drawBullet(p);

  // ============ 7. TECHNICAL IMPLEMENTATION ============
  page = addPage();
  drawHeading('7. Technical Implementation Details', 1);
  
  drawHeading('Component Architecture', 2);
  const components = [
    'UI Primitives (ui.tsx): ButtonLink, Container, Section, SectionHead, Kicker, Chip, GlassCard, Reveal, Spotlight, AppMark, FunCard, Icon, Emoji',
    'Layout Components: Header, Footer, HeroDeviceShowcase, AppPhonePair, ScreenshotPhone',
    'Demo Components: AngelTalkDemo, BloomLearnDemo, BloomFocusDemo, NexiaBridgeDemo, AngelArticDemo, SpellPalsDemo, KidsLearningDemo',
    'Data Display: FeatureBento, WhyUsBento, JourneyPath, WhoAccordion, WhoList, HowSteps, CompareTable, PromiseShowcase',
    'App-Specific: AngelExtras, BloomSteps, BloomChapters, NexiaPortals, HeroWorlds, FocusGames, StartWhere, ContactEnvelope, ContactDecorations, DownloadPanel, StoreBadges, TryFrame',
    'JSON-LD: Structured data for Organization, WebSite, SoftwareApplication, FAQPage, AboutPage, BreadcrumbList'
  ];
  for (const c of components) drawBullet(c);
  
  drawHeading('Performance Optimizations', 2);
  const perf = [
    'Dynamic imports (next/dynamic) for below-the-fold sections: PromiseShowcase, ContactEnvelope, ContactDecorations, WhoAccordion, JourneyPath, Approach, Shop, StartWhere',
    'Image optimization with next/image: priority loading for hero, responsive sizes, WebP/AVIF',
    'Code splitting per app page',
    'Static generation for all app pages (generateStaticParams)',
    'Font optimization with next/font',
    'CSS-in-JS avoided - using Tailwind utility classes',
    'Minimal JavaScript hydration on first screen'
  ];
  for (const p of perf) drawBullet(p);
  
  drawHeading('Data Management', 2);
  const data = [
    'apps.ts: Single source of truth for all 7 apps (900+ lines)',
    'Each app: slug, name, emoji, accent color, tagline, category, summary, intro, platforms, languages, highlights, audience, features, steps, comparison, why, faq, disclaimer, credits, taglines',
    'Centralized focus games list (15 games, 12+ skills)',
    'Centralized hero worlds (8 worlds, 40 heroes)',
    'BloomLearn chapters: 13 Science chapters + Math/English subjects',
    'site.ts: Site metadata (name, tagline, description, email, URL)',
    'downloads.ts: Download management for shop'
  ];
  for (const d of data) drawBullet(d);

  // ============ 8. DEPLOYMENT ============
  page = addPage();
  drawHeading('8. Deployment & Platform Information', 1);
  
  drawHeading('Target Platforms', 2);
  drawText('All 7 apps target both Android and iOS:', { size: 11 });
  drawBullet('Built with Expo and React Native');
  drawBullet('Web versions available as live demos on the website');
  drawBullet('App Store and Google Play releases "coming soon"');
  drawBullet('Website built with Next.js 15, deployable to Vercel, Netlify, or any Node.js host');
  
  drawHeading('Configuration Files', 2);
  const configs = [
    'package.json: Dependencies, scripts (dev, build, start, lint)',
    'next.config.ts: Next.js configuration, image domains, experimental features',
    'tsconfig.json: TypeScript configuration with path aliases (@/*)',
    'postcss.config.mjs: PostCSS with Tailwind CSS',
    'tailwind.config.ts: Custom design tokens (colors, spacing, animations)',
    'globals.css: Global styles, CSS variables for theming, custom animations (marquee, swap-in, fade-up)',
    '.env.local: Environment variables (not committed)',
    'AGENTS.md: AI agent instructions for this codebase',
    'CLAUDE.md: Project-specific instructions',
    'README.md: Project overview'
  ];
  for (const c of configs) drawBullet(c);
  
  drawHeading('Development Workflow', 2);
  const workflow = [
    'BACKLOG.md: Auto-generated by PM Connect - tracks all git commits, modified files, coding sessions',
    'Component-driven development with Storybook-style isolated components',
    'Type-first development: all app data typed in apps.ts',
    'Dynamic route generation for app pages',
    'Structured data (JSON-LD) for SEO on every page',
    'Responsive design: mobile-first with Tailwind breakpoints (sm, md, lg, xl)',
    'Dark mode support via CSS variables and Tailwind dark:',
    'Calm mode: reduces animations and visual intensity'
  ];
  for (const w of workflow) drawBullet(w);

  // ============ APPENDIX ============
  page = addPage();
  drawHeading('Appendix A: Complete App Comparison Matrix', 1);
  
  const comparisonHeaders = ['Feature', 'Angel Talk', 'BloomLearn', 'Bloom Focus', 'Nexia Bridge', 'Angel Artic', 'Spell Pals', 'Kids Learning'];
  const comparisonRows = [
    ['Category', 'AAC Communication', 'Video Lessons', 'Attention Training', 'Therapy Platform', 'Speech Practice', 'Spelling & Reading', 'School Subjects'],
    ['Primary Age', 'All ages', '4-10', '4-12', 'Team-based', '3-8', '4-9', '5-11 (Years 1-6)'],
    ['Languages', 'EN, AR', 'EN, AR', 'EN, AR', 'EN, AR', 'EN, AR, UR, ES', 'EN', 'EN'],
    ['Platforms', 'Android, iOS', 'Android, iOS', 'Android, iOS', 'Android, iOS', 'Android, iOS', 'Android, iOS', 'Android, iOS'],
    ['Offline', 'Core board', 'Yes', 'Yes', 'Partial', 'Yes', 'Yes', 'Yes'],
    ['Ads', 'None', 'None', 'None', 'None', 'None', 'None', 'None'],
    ['Accounts', 'Optional', 'Optional', 'Required (therapist)', 'Required', 'None', 'None', 'Optional'],
    ['Parent PIN', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Arabic RTL', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'No', 'No'],
    ['Live Demo', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
    ['Price Model', 'Affordable', 'TBD', 'TBD', 'Team-based', 'Free', 'Free', 'Free']
  ];
  
  const colWidth = contentWidth / comparisonHeaders.length;
  drawTable(comparisonHeaders, comparisonRows, comparisonHeaders.map(() => colWidth));
  
  drawHeading('Appendix B: BloomLearn Science Chapters (Grade 3)', 2);
  const scienceChapters = [
    '1. Plants and Their Parts',
    '2. What Plants Need',
    '3. Animals and Their Habitats',
    '4. Life Cycles',
    '5. Food Chains',
    '6. The Human Body',
    '7. Staying Healthy',
    '8. Materials and Their Properties',
    '9. Rocks and Soil',
    '10. Light and Shadows',
    '11. Forces and Magnets',
    '12. Sound',
    '13. Electricity'
  ];
  for (const ch of scienceChapters) drawBullet(ch);
  
  drawHeading('Appendix C: Bloom Focus - 15 Games & 12+ Skills', 2);
  const focusGames = [
    ['Tap the Stars', 'Sustained attention'],
    ['Flash Match', 'Processing speed'],
    ['Find the Blue', 'Visual attention'],
    ['Flock Focus', 'Filtering distractions'],
    ['Memory Sequence', 'Working memory'],
    ['Spatial Grid', 'Spatial memory'],
    ['Go / No-Go', 'Impulse control'],
    ['Color Clash', 'Cognitive inhibition'],
    ['Switch Sort', 'Cognitive flexibility'],
    ['Listen for Apple', 'Auditory attention'],
    ['Follow the Path', 'Following instructions'],
    ['Multi-Modal Focus', 'Divided attention'],
    ['Puzzle Match', 'Visual matching'],
    ['Block Builder', 'Pattern copying'],
    ['Maze Path', 'Planning & tracking']
  ];
  drawTable(['Game', 'Attention Skill'], focusGames, [200, contentWidth - 200]);
  
  drawHeading('Appendix D: Nexia Bridge - 8 Portals', 2);
  const portals = [
    ['Parent', 'Progress, home practice, messages, Child Mode'],
    ['Behavior (ABA)', 'Datasheets, targets, graphs, BIP, notes'],
    ['Speech (SLP)', 'Plan, drills, goals, practice, graphs'],
    ['Occupational Therapy', 'Plan, tools, checklists, goals, graphs'],
    ['Remedial', 'Plan, goals, graphs, notes'],
    ['Teacher', 'Today, students, notes, Family tab'],
    ['Supervisor', 'Reviews, staff observation, reports, templates'],
    ['Administrator', 'Portals, cases, centres, billing, settings']
  ];
  drawTable(['Portal', 'Features'], portals, [150, contentWidth - 150]);
  
  drawHeading('Appendix E: Hero Worlds (Bloom Focus)', 2);
  const heroWorlds = [
    ['Space Explorers', 'Captain Blastoff, Astro Ace, Zib Zorp, Robo Bolt, Saucer Sam'],
    ['Dino Land', 'Rexy Roarson, Longneck Larry, Zippy Zap, Chompy Chomp, Egg-bert'],
    ['Ocean Friends', 'Finley Flipper, Coral Queen, Shelly Shore, Bubbles, Pearl'],
    ['Forest Guardians', 'Wise Owl, Bramble Bear, Fern Fox, Mossy Moose, Twig'],
    ['Magic Kingdom', 'Sparkle Crown, Wand Willow, Crystal Knight, Glimmer Gnome, Mystic Moon'],
    ['City Heroes', 'Captain Courage, Doctor Dawn, Builder Ben, Pilot Pete, Nurse Nina'],
    ['Mountain Peaks', 'Summit Sam, Ridge Ranger, Peak Paula, Cliff Climber, Alpine Alex'],
    ['Rainbow Valley', 'Prism Penny, Hue Hugh, Spectrum Sue, Tint Tim, Chroma Chloe']
  ];
  drawTable(['World', 'Heroes'], heroWorlds, [150, contentWidth - 150]);
  
  // Save PDF
  const pdfBytes = await pdfDoc.save();
  const outputPath = path.join(__dirname, '..', 'Hope-Bridge-Digital-Website-Documentation.pdf');
  fs.writeFileSync(outputPath, pdfBytes);
  console.log(`PDF generated: ${outputPath}`);
  console.log(`Pages: ${pdfDoc.getPageCount()}`);
}

generatePDF().catch(console.error);
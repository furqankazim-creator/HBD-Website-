const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

const OUT = path.join(__dirname, '..', 'Hope-Bridge-Digital-Page-Guide.pdf');
const W = 595.28, H = 841.89, M = 48, CW = W - M * 2;
const C = {
  ink: rgb(0.08, 0.16, 0.16), muted: rgb(0.31, 0.39, 0.38), coral: rgb(0.93, 0.28, 0.16),
  pale: rgb(1, 0.98, 0.94), mint: rgb(0.87, 0.96, 0.91), yellow: rgb(1, 0.91, 0.53),
  line: rgb(0.84, 0.87, 0.83), white: rgb(1, 1, 1), soft: rgb(0.95, 0.96, 0.93),
};

const sections = [
  {
    title: 'How to use this guide',
    intro: 'This guide describes the pages, shared navigation and visitor features currently implemented in the Hope Bridge Digital website. Routes with brackets are templates: the same page design is filled with different app, product, article or order data.',
    blocks: [
      ['Route types', ['Static pages have a fixed route and content. Dynamic pages use a slug or order reference to load the right content. Admin and order pages may need credentials, a valid order, a database connection or configured payment services.']],
      ['A note about availability', ['A route being present in the project does not by itself mean the public website is deployed. Public availability, live payment processing and email delivery depend on the connected domain, hosting, database and service credentials.']],
    ],
  },
  {
    title: 'Shared site experience', route: 'All public pages',
    intro: 'The site wraps public content in a common header, footer and responsive layout so visitors can move between apps, the shop, articles and support.',
    blocks: [
      ['Header and navigation', ['The shared header provides links into the main site areas and the cart. Visitors can switch the visual theme and enable calm mode; those display choices are remembered in browser storage. A skip-to-content link supports keyboard navigation.']],
      ['Cart and checkout memory', ['The cart is available across the site and remembers its contents in browser storage. Checkout also remembers the buyer name and email on that device to reduce repeat typing. Clearing browser site data removes these saved preferences.']],
      ['Footer and support', ['The footer links to Privacy, Terms, Refunds and the main site sections. Contact and newsletter forms are available from the site experience; submissions use the website API and email service configuration.']],
      ['Responsive and accessible details', ['Pages use responsive layouts, semantic headings, descriptive page metadata and focus-aware navigation. The site includes a reduced-motion/calm presentation and light or dark theme support.']],
    ],
  },
  {
    title: 'Home page', route: '/',
    intro: 'The home page is the main introduction to Hope Bridge Digital and directs families, educators and therapists to the right app or learning resource.',
    blocks: [
      ['Hero and quick paths', ['A prominent brand message introduces the site, with calls to explore the apps and resources. The visual device showcase and audience links help visitors orient themselves.']],
      ['App and resource discovery', ['The page presents the seven apps, learning materials, product highlights and a guided “start here” path. Visitors can jump to the shop, browse the app pages or open a recommendation based on a learning need.']],
      ['Benefits and approach', ['Sections explain the design principles, intended audiences, privacy-minded product approach, and how the apps fit together from communication through learning and focus.']],
      ['Articles, reviews and contact', ['The home page can feature recent published articles, reviews and a contact section. Contact form submissions ask for a name, email and message, with optional role/app context.']],
    ],
  },
  {
    title: 'About page', route: '/about',
    intro: 'The About page explains who the site serves and what Hope Bridge Digital makes.',
    blocks: [
      ['What visitors find', ['A company introduction, an overview of the apps, links to shop resources, common questions and direct contact details. FAQs describe the intended audiences, supported languages, product types and the educational nature of the tools.']],
      ['Navigation and structured data', ['App links lead to their individual pages, the shop link opens the product catalogue, and the page includes structured About and FAQ information for search engines.']],
    ],
  },
  {
    title: 'App detail pages', route: '/apps/[slug]',
    intro: 'One reusable page template provides a detailed overview and an interactive browser demo for each of the seven apps.',
    blocks: [
      ['Available app routes', ['/apps/angel-talk - AAC communication and picture-based speech.\n/apps/bloomlearn - Calm narrated video lessons and learning stages.\n/apps/bloom-focus - Attention and focus games.\n/apps/nexia-bridge - Role-based portals for a child’s support team.\n/apps/angel-artic - Guided speech-sound practice.\n/apps/spell-pals - Spelling and early reading games.\n/apps/kids-learning - English, Maths and Science learning activities.']],
      ['Typical page sections', ['The template includes an app introduction, platform and language details, a live demo, feature groups, intended audiences, a step-by-step explanation, comparison or highlights, frequently asked questions, and a final download or next-step area. The exact sections vary to suit each app.']],
      ['What visitors can do', ['Visitors can try the interactive demo in the browser, review whether an app fits their needs, compare product capabilities and follow app-store or related-resource links when available. A page may show a coming-soon state if a platform release is not available.']],
    ],
  },
  {
    title: 'Shop catalogue', route: '/shop',
    intro: 'The shop catalogue lists digital learning products and helps visitors narrow the selection before opening a product page.',
    blocks: [
      ['Catalogue contents', ['Products include e-books, printables, interactive books, token economy kits and bundles. Free resources are identified so visitors can request them without payment. Product availability and details are drawn from the active catalogue.']],
      ['Browse and filter', ['The catalogue interface supports browsing product cards and using available categories, filters or search controls. Product cards show key information and link to the matching detail page. External store links may appear when configured.']],
      ['Cart and free downloads', ['Paid items can be added to the shared cart. Free items use a name-and-email delivery form, create a free order record and open a private download page. The free-download form is separate from newsletter subscription.']],
    ],
  },
  {
    title: 'Product detail page', route: '/shop/[slug]',
    intro: 'Each active product has a page that explains what the visitor is considering and how delivery works.',
    blocks: [
      ['Product information', ['A page can include the product title, description, price, type, format, page count, preview gallery and at-a-glance facts. Print products may offer paper-size choices. Bundles and kits use their own format descriptions.']],
      ['Purchase controls', ['Visitors can add a paid product to the cart or request a free resource. Related products help visitors continue browsing. Breadcrumbs return to the home page or catalogue.']],
      ['Order delivery', ['After successful PayPal payment, a download link is available on the order page and emailed to the purchaser. Product detail pages describe the download steps and any product-specific instructions.']],
    ],
  },
  {
    title: 'Checkout page', route: '/checkout',
    intro: 'Checkout gathers buyer details, confirms the cart and starts PayPal payment for eligible paid products.',
    blocks: [
      ['Before payment', ['The buyer reviews cart contents and enters a name and email address. Checkout validates that the cart contains purchasable items and uses server-side catalogue prices. A free item is delivered through its product page rather than paid checkout.']],
      ['PayPal and order status', ['The site creates a PayPal order, then captures and checks the payment. Files are released only after the payment capture is confirmed. If PayPal places a payment under review or the payment fails, checkout displays a status message and the files remain unavailable until confirmed.']],
      ['After payment', ['A successful purchase opens the order page and sends an email receipt with download links when email delivery is configured.']],
    ],
  },
  {
    title: 'Order and download page', route: '/order/[ref]',
    intro: 'The order page is a private, time-limited destination for order status, receipt information and digital files.',
    blocks: [
      ['Order lookup and privacy', ['The order reference is combined with a signed access token. The page can show an unpaid/pending state or a completed order. Visitors should keep the link private because it provides access to the order.']],
      ['Completed order', ['The page lists purchased files, provides download actions, shows the order date and total, and explains the email receipt. A buyer can bookmark the page for up to 90 days. Individual downloads are limited to 10 per file; contact support if access fails.']],
      ['Free order', ['A free download uses the same order page experience, with a zero total and a reminder to save the file locally.']],
    ],
  },
  {
    title: 'Blog index', route: '/blog',
    intro: 'The blog index lists published educational articles and guides.',
    blocks: [
      ['Article discovery', ['Visitors can browse published posts, open featured guides and follow related article links. The index can include grouped or highlighted “More guides” content. Only published posts are intended for public display.']],
      ['Newsletter', ['Newsletter signup collects an email address for occasional updates. Subscription is separate from purchases and free downloads; subscribers can unsubscribe by replying to an email or contacting the site.']],
    ],
  },
  {
    title: 'Blog article page', route: '/blog/[slug]',
    intro: 'Each article page presents a single guide with reading, navigation and related-content features.',
    blocks: [
      ['Article layout', ['The page can show a category, headline, summary, author/date information, body sections, a table of contents, illustrations and questions parents ask. Article content is loaded by its slug.']],
      ['Keep exploring', ['Readers can follow related articles, return to the blog index or subscribe to the newsletter. Unknown or unpublished slugs show the not-found page.']],
    ],
  },
  {
    title: 'Privacy policy', route: '/privacy',
    intro: 'The Privacy page describes the information the website handles and the choices available to visitors.',
    blocks: [
      ['Topics covered', ['Information provided for orders, free downloads, contact and newsletter; purposes for using it; payment and service providers; browser storage and cookies; anonymous visit statistics; retention; and privacy requests.']],
      ['How to get help', ['Visitors can email admin@hopebridgedigital.com or use the contact form to ask a question or request access, correction or deletion of information. Local rights may vary.']],
    ],
  },
  {
    title: 'Terms of use', route: '/terms',
    intro: 'The Terms page explains the rules for using the website and purchasing digital resources.',
    blocks: [
      ['Topics covered', ['Product and pricing basics, order/payment and delivery, personal and classroom use, download access limits, educational disclaimers, intellectual property, availability and changes, liability limits and local consumer rights.']],
      ['For customers', ['The terms explain that products are digital files, set out the default licence for household or directly supported classroom use, and prohibit redistribution or resale without permission. Product-specific terms can take precedence where stated.']],
    ],
  },
  {
    title: 'Refunds and order support', route: '/refunds',
    intro: 'The Refunds page sets expectations for help with digital orders and download problems.',
    blocks: [
      ['Support cases', ['It explains how to report a missing, expired or damaged file, a file that will not open, a product materially different from its description, or a duplicate charge. The policy describes a 30-day request window for the listed issues and possible replacement or refund after review.']],
      ['Request details', ['Customers should provide the order reference, checkout email, product name and a short description of the issue. The page notes that local consumer cancellation and refund rights continue to apply.']],
    ],
  },
  {
    title: 'Admin dashboard', route: '/admin',
    intro: 'The admin route is a private operations area for managing the site catalogue and reviewing site activity.',
    blocks: [
      ['Admin access', ['The dashboard uses a staff login configured outside the public website. A successful session is held in a secure, HTTP-only staff cookie. Public visitors should not have admin credentials.']],
      ['Dashboard tools', ['Depending on configuration, staff can review order and revenue summaries, contact messages, newsletter subscribers, visit statistics, product catalogue entries, product files/media and blog posts. The dashboard also includes payment configuration/status tools.']],
      ['Important dependency', ['Administrative functions require the database and appropriate environment configuration. This page is not intended for customers.']],
    ],
  },
  {
    title: 'Not found and supporting pages', route: 'Fallback and site metadata',
    intro: 'The site has supporting routes that help browsers, crawlers and installable-app metadata work correctly.',
    blocks: [
      ['Not found page', ['Unknown routes and invalid dynamic slugs use a branded not-found response with a path back into the site.']],
      ['Sitemap and robots', ['/sitemap.xml lists public routes for search discovery. /robots.txt communicates crawler rules. These are generated from the site configuration.']],
      ['Icons, manifest and social preview', ['/icon.svg, /apple-icon.png and /manifest.webmanifest provide browser/app identity. /opengraph-image supplies a social sharing preview.']],
    ],
  },
  {
    title: 'Behind-the-page services', route: 'Internal APIs',
    intro: 'Public pages use server endpoints to retrieve catalogue information and handle visitor actions. These endpoints are not ordinary visitor pages.',
    blocks: [
      ['Visitor actions', ['/api/contact stores contact requests and triggers email notifications. /api/newsletter manages subscribers. /api/free creates a free order and sends its download information. /api/track records aggregate visit details when configured.']],
      ['Shop and delivery', ['/api/products returns catalogue information. /api/paypal/create-order and /api/paypal/capture start and confirm checkout. /api/download validates a signed token and paid order before returning a file. /api/media/[id] serves stored media.']],
      ['Staff services', ['/api/admin/* routes support staff sign-in, overview data, products, blog posts, files, messages, subscribers, visit statistics and PayPal configuration checks. Requests are protected by staff authentication where appropriate.']],
    ],
  },
  {
    title: 'Main visitor journeys', route: 'At a glance',
    intro: 'These journeys connect the individual pages into practical tasks.',
    blocks: [
      ['Find an app', ['Home page -> app detail page -> try the live demo -> review details -> follow the available platform or next-step link.']],
      ['Buy a digital product', ['Shop -> product detail -> add to cart -> checkout -> PayPal confirmation -> private order page -> download and save the file.']],
      ['Get a free resource', ['Shop or product detail -> enter name and email -> private download page and delivery email. This does not subscribe the visitor to marketing email.']],
      ['Get support', ['Contact form or support email -> staff review -> reply by email. For a download or payment issue, include the order reference.']],
    ],
  },
];

function ascii(s) {
  return String(s).replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, '-').replace(/\u2026/g, '...').replace(/\u2022/g, '-')
    .replace(/\u2192/g, '->').replace(/\u2264/g, '<=').replace(/\u2265/g, '>=').replace(/[^\x20-\x7E]/g, '');
}

async function main() {
  const doc = await PDFDocument.create();
  doc.setTitle('Hope Bridge Digital - Website Page Guide');
  doc.setAuthor('Hope Bridge Digital');
  doc.setSubject('Website pages, features, routes and visitor journeys');
  doc.setKeywords(['Hope Bridge Digital', 'website guide', 'page documentation']);
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  let page, y, pageNo = 0;

  function newPage() {
    page = doc.addPage([W, H]); pageNo++; y = H - 62;
    page.drawRectangle({ x: 0, y: H - 12, width: W, height: 12, color: C.coral });
    page.drawText('HOPE BRIDGE DIGITAL  /  WEBSITE PAGE GUIDE', { x: M, y: H - 37, size: 8, font: bold, color: C.muted });
    page.drawLine({ start: { x: M, y: 42 }, end: { x: W - M, y: 42 }, thickness: 0.6, color: C.line });
    page.drawText('Page descriptions reflect the current project implementation.', { x: M, y: 27, size: 7.5, font: regular, color: C.muted });
    page.drawText(String(pageNo), { x: W - M - 18, y: 27, size: 8, font: bold, color: C.muted });
    return page;
  }
  function linesFor(text, font, size, maxWidth) {
    const words = ascii(text).split(/\s+/); const lines = []; let line = '';
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) > maxWidth && line) { lines.push(line); line = word; }
      else line = candidate;
    }
    if (line) lines.push(line);
    return lines;
  }
  function ensure(height) { if (y - height < 58) newPage(); }
  function paragraph(text, opts = {}) {
    const size = opts.size || 10, font = opts.bold ? bold : regular, lineHeight = opts.lineHeight || size * 1.48;
    const x = opts.x ?? M, width = opts.width ?? CW;
    for (const line of linesFor(text, font, size, width)) {
      ensure(lineHeight + 2);
      page.drawText(line, { x, y: y - size, size, font, color: opts.color || C.muted }); y -= lineHeight;
    }
    y -= opts.after ?? 6;
  }
  function heading(text) {
    ensure(38); y -= 7;
    page.drawText(ascii(text), { x: M, y: y - 16, size: 16, font: bold, color: C.ink });
    y -= 26;
  }
  function sectionTitle(title, route, intro) {
    newPage();
    page.drawRectangle({ x: M, y: y - 43, width: CW, height: 43, color: C.mint });
    page.drawText(ascii(title), { x: M + 14, y: y - 19, size: 19, font: bold, color: C.ink });
    if (route) {
      const rw = regular.widthOfTextAtSize(ascii(route), 9);
      page.drawText(ascii(route), { x: W - M - rw - 14, y: y - 18, size: 9, font: regular, color: C.coral });
    }
    y -= 61;
    paragraph(intro, { size: 10.5, color: C.ink, after: 11 });
  }
  function block(title, body) {
    ensure(40);
    page.drawRectangle({ x: M, y: y - 24, width: 4, height: 24, color: C.coral });
    page.drawText(ascii(title), { x: M + 13, y: y - 17, size: 11, font: bold, color: C.ink });
    y -= 31;
    for (const item of (Array.isArray(body) ? body : String(body).split('\n'))) paragraph(item, { size: 9.4, x: M + 14, width: CW - 14, after: 5 });
    y -= 3;
  }

  // Cover
  page = doc.addPage([W, H]); pageNo++; page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C.pale });
  page.drawRectangle({ x: 0, y: H - 20, width: W, height: 20, color: C.coral });
  page.drawCircle({ x: W - 70, y: H - 105, size: 94, color: C.yellow, opacity: 0.85 });
  page.drawCircle({ x: W - 145, y: H - 170, size: 43, color: C.mint, opacity: 1 });
  page.drawText('HOPE BRIDGE DIGITAL', { x: M, y: H - 180, size: 11, font: bold, color: C.coral, characterSpacing: 1.4 });
  page.drawText('Website Page', { x: M, y: H - 260, size: 37, font: bold, color: C.ink });
  page.drawText('Guide', { x: M, y: H - 305, size: 37, font: bold, color: C.coral });
  page.drawLine({ start: { x: M, y: H - 334 }, end: { x: M + 105, y: H - 334 }, thickness: 4, color: C.yellow });
  const coverLines = [
    'A practical overview of every public page, dynamic template,',
    'customer journey and site support area.',
  ];
  let cy = H - 375;
  for (const l of coverLines) { page.drawText(l, { x: M, y: cy, size: 14, font: regular, color: C.muted }); cy -= 23; }
  page.drawRectangle({ x: M, y: 140, width: CW, height: 130, color: C.white, borderColor: C.line, borderWidth: 1 });
  page.drawText('IN THIS GUIDE', { x: M + 20, y: 238, size: 9, font: bold, color: C.coral });
  page.drawText('Page descriptions  |  Navigation  |  Shop and checkout', { x: M + 20, y: 210, size: 11, font: bold, color: C.ink });
  page.drawText('Downloads  |  Policies  |  Admin  |  Visitor journeys', { x: M + 20, y: 188, size: 11, font: bold, color: C.ink });
  page.drawText('Edition: December 2026', { x: M, y: 75, size: 9, font: regular, color: C.muted });
  page.drawText('Prepared from the current website project files', { x: M, y: 58, size: 9, font: regular, color: C.muted });

  // Contents
  newPage();
  page.drawText('Contents', { x: M, y: y - 22, size: 26, font: bold, color: C.ink }); y -= 52;
  paragraph('Use this guide to understand what each route is for and what visitors can do there.', { size: 10.5, color: C.muted, after: 13 });
  sections.forEach((s, i) => {
    ensure(24);
    page.drawText(String(i + 1).padStart(2, '0'), { x: M, y: y - 10, size: 9, font: bold, color: C.coral });
    page.drawText(ascii(s.title), { x: M + 32, y: y - 10, size: 10, font: bold, color: C.ink });
    if (s.route) {
      const label = ascii(s.route), rw = regular.widthOfTextAtSize(label, 8);
      page.drawText(label, { x: W - M - rw, y: y - 10, size: 8, font: regular, color: C.muted });
    }
    page.drawLine({ start: { x: M + 32, y: y - 16 }, end: { x: W - M, y: y - 16 }, thickness: 0.4, color: C.line });
    y -= 25;
  });

  sections.forEach((s) => {
    sectionTitle(s.title, s.route, s.intro);
    s.blocks.forEach(([title, body]) => block(title, body));
  });

  const bytes = await doc.save();
  fs.writeFileSync(OUT, bytes);
  console.log(`Created ${OUT} (${doc.getPageCount()} pages)`);
}

main().catch((err) => { console.error(err); process.exit(1); });

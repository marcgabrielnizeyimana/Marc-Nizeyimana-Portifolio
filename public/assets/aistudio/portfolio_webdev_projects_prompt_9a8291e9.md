# PROMPT — Portfolio "Projects" section (Web Development): 2 projects only

## ROLE AND SCOPE
You are editing the existing portfolio website of Marc Gabriel Nizeyimana (aspiring Data Analyst and web developer, Maputo, Mozambique). Change ONLY the **Projects → Web Development** page ("Web Development Portfolio", Division 01 · Engineering & Interfaces), its filter bar, its stat panel, and the pop-up opened by each card's **"Explore Project"** button. Do not touch the header, the "Switch to Data Analytics" link, the "Manage Projects" button, the About and Contact sections, or the Data Analytics projects page. Keep the current visual language exactly: light grey/white soft cards, rounded corners, soft shadows, pink accent, dark navy text, monospace font for tags and tool lists, a small pink icon per card, numbered pink "01." steps. Plain HTML, CSS and vanilla JavaScript only (no frameworks, no CDN dependencies). The result must not look AI-generated or templated.

## HARD RULES (read twice)
1. The page contains **exactly 2 projects**, in the order below. Delete every other card, including "Coming soon" and "Editable Sample" cards, and remove the badge text "Editable Sample · Coming soon".
2. **Use only the facts written in this prompt.** Never invent numbers, clients, results, testimonials, tools, links or screenshots. Where something is unknown, leave an HTML comment `<!-- [ADD: …] -->` and hide the element until it is filled.
3. **Honest framing.** Both are real client websites that Marc designed and built, and the clients already use them. Never present them as personal concepts, "samples" or templates. Midnight Annie's is shown on a **provisional preview link** (Vercel); say "Live preview", never "production site".
4. Show skill levels as words, never as percentages. No fake metrics such as traffic, conversion rates, speed scores or client revenue.
5. The tools line of each project comes from one config value, so Marc can correct it in one place: `tools: ["HTML", "CSS", "JavaScript"]`  `<!-- [CONFIRM: exact stack used; edit here only] -->`. Do not show WordPress, React or TypeScript anywhere unless Marc adds them.

---

## PAGE-LEVEL CHANGES
- **Intro text** (replace the current paragraph): "Two websites I designed and built for real clients: a seven-page corporate site for a Mozambican operations-management company, and a restaurant, bar and live-music site for a venue in Manitoba, Canada. Each case study shows the problem, the structure, the design decisions and what I built."
- **Stat panel** (replace "4 Total / 6 Listed Technologies"): label `Client Websites`, two tiles: `2` Live client projects · `3` Core technologies (HTML, CSS, JavaScript). Compute the technologies number from the `tools` config, not by hand.
- **Filter bar:** keep only `All (2)`, `HTML`, `CSS`, `JavaScript` (generated from the `tools` config), plus the search box. Remove WordPress, React and TypeScript filters. If a filter has all projects, it still shows.
- **Cards:** two columns on desktop, one on phones.

---

## THE 2 PROJECTS (order: SIG first, Midnight Annie's second)

### PROJECT 1 — SIG Corporate Website
- **Card header (left, monospace, pink):** `SIG, SA · Corporate Website`   **(right):** `7 pages · PT`
- **Card mini-panel (replaces the 4 grey boxes):** four small tiles for the four services: `Care Auto` · `Procurement & Logistics` · `Property Management` · `Business Hub`
- **Card label (pink):** `Corporate Website · Client Project`
- **Title:** SIG — Integrated Operations Management
- **Card description:** A seven-page corporate website for SIG, SA, a Mozambican company that manages vehicles, purchasing, properties and office space for businesses, NGOs, expatriates and private clients. It explains four complex services in plain language and turns visitors into service requests.
- **Card footer tags:** HTML · CSS · JavaScript
- **Status badge (top right of card text):** `Client project · In use`
- **Live link:** `https://sigmz.com/` (button "Visit Live Site")
- **GitHub URL:** `https://github.com/marcgabrielnizeyimana/SIG`   **README URL:** `https://github.com/marcgabrielnizeyimana/SIG/blob/main/README.md`
- **Project Overview:** I designed and built the website for SIG, SA (*Serviços Integrados de Gestão Operacional*). The page copy is in Portuguese. The site has seven pages: Home, About, Care Auto, Procurement, Property Management, Business Hub and Contact, with a shared header and footer and an active-menu state.
- **Business Problem / Objective:** SIG offers four different services, which is hard to explain in one site. The goal was to make a complicated, multi-service company easy to understand and easy to hire. One message repeats on every page: *"Nós gerimos a complexidade por si."* (We manage the complexity for you.)
- **Design & build decisions (numbered pink steps):**
  1. **One message, many pages.** The same sentence ends every page so the brand promise is remembered.
  2. **Problem first.** Each service page opens with the customer's problem in plain words, then the promise, then a clear list of what is included.
  3. **A colour per service.** A soft tint and icon colour tells a visitor which service they are reading, without a label.
  4. **Always a next step.** "Request service" buttons within one scroll, WhatsApp and click-to-call, and a contact form with name or organisation, phone, email, city, client type, service of interest, message and a privacy-consent checkbox.
  5. **Trust signals.** An ethical-commitment card, an explanation of the supervised process, a four-step method (Get in touch → Assessment and planning → Controlled execution → Delivery and report) and full contact details on every page.
- **What I built (two-column table, "Area" and "What it involved"):** UI design (layouts, colour, type, spacing, icons per service) · Front-end development (seven linked pages, shared header and footer, active-menu state, photo slideshows on service pages, scroll-reveal animations, contact form with required fields) · Content structure (one page per service: problem, promise, checklist) · Conversion design (request buttons, WhatsApp, call, form) · Delivery (built for a live business and deployed for client use).
- **Key facts (stat tiles, use only these):** `7` pages · `4` services · `4` conversion paths (request buttons, WhatsApp, click-to-call, contact form) · `1` message repeated site-wide.
- **Skills demonstrated (tags):** Web design · Front-end development · UI components · Information architecture · Conversion-focused design · Forms and UX · B2B copy structure · Working with a client · Deployment
- **Screens for the gallery (file order):** `assets/sig/screens/01_home_hero.jpg` … `18_footer.jpg` (18 images). Group them under captions: Home (01–06), About (07–08), Care Auto (09–10), Procurement (11–12), Property Management (13–14), Business Hub (15–16), Contact (17), Footer (18).
- **Extra visuals:** `assets/sig/site_map.png` (the seven pages), `assets/sig/service_lines.png` (the four services), `assets/sig/design_language.png` (colours, type, components).

### PROJECT 2 — Midnight Annie's Website
- **Card header (left, monospace, pink):** `Midnight Annie's · Restaurant Website`   **(right):** `EN · FR`
- **Card mini-panel:** four small tiles for the visitor goals: `Order takeout` · `Reserve a table` · `Live music` · `Plan a visit`
- **Card label (pink):** `Restaurant & Bar Website · Client Project`
- **Title:** Midnight Annie's — Restaurant & Cocktail Bar
- **Card description:** A complete website for a restaurant, cocktail bar and live-music venue in Winnipeg Beach, Manitoba: filterable menu and takeout ordering, table reservations, live-music events, accessibility information, and everything a guest needs to plan a visit. Available in English and French.
- **Card footer tags:** HTML · CSS · JavaScript
- **Status badge:** `Client project · Live preview`
- **Live link:** `https://midnight-annie-s.vercel.app/` (button "Open Live Preview"). Under the button, in small text: "Provisional preview deployment; the client uses the site."
- **GitHub URL:** `https://github.com/marcgabrielnizeyimana/Midnight-Annie-s`   **README URL:** `https://github.com/marcgabrielnizeyimana/Midnight-Annie-s/blob/main/README.md`
- **Project Overview:** I designed and built the website for Midnight Annie's, a restaurant, cocktail bar and live-music venue at 46 Main St, Winnipeg Beach, Manitoba. The page has 16 sections, from the hero to the footer, with a language switch (English/French) in the header.
- **Business Problem / Objective:** Turn visitors into diners: order takeout, book a table, or come to a live-music night. Guests include locals, beachgoers and visitors across Manitoba, including people with accessibility needs.
- **Design & build decisions (numbered pink steps):**
  1. **Food first.** Large photography leads every section, so the site sells the experience before it explains it.
  2. **One accent colour.** Gold marks everything clickable or important (buttons, labels, ratings), so guests learn where to look.
  3. **Calm structure.** Every section follows one pattern: small gold label, serif heading, thin divider, short intro, content.
  4. **Organised around guest goals.** Order, reserve, see what's on, plan the visit — not around the restaurant's internal structure.
  5. **Practical information is never hidden.** Phone, hours and address appear in the top bar, the reservation panel, the location section and the footer. Accessibility has its own section, "Designed for Every Guest".
- **What I built (two-column table):** UI design (layout, colour, type, spacing, cards, buttons, section rhythm) · Front-end development (filterable menu tabs, carousel and testimonial slider, FAQ accordion, reservation form, cart-style order buttons, language switch) · Content structure (menu, events, hours and accessibility details turned into scannable sections) · Integrations (embedded Google Map with directions, social links, newsletter sign-up) · Delivery (built for a live business and deployed on Vercel for preview).
- **Key facts (stat tiles, use only these):** `16` page sections · `2` languages (EN, FR) · `8` menu categories · `4` ways to act (order, reserve, live music, visit).
- **Skills demonstrated (tags):** Web design · Front-end development · UI components · Information architecture · Accessibility-minded content · Forms and UX · Working with a client · Deployment (Vercel)
- **Screens for the gallery:** `assets/midnight-annies/screens/01_hero.jpg` … `16_footer.jpg` (16 images). Group captions: Hero (01), Menu (02–03), Takeout (04), About & services (05), Featured & promos (06–07), Reservation (08), Live music (09–10), Accessibility (11), Reviews (12), Location & hours (13), FAQ (14), Community & footer (15–16).
- **Extra visuals:** `assets/midnight-annies/visitor_journeys.png`, `assets/midnight-annies/design_language.png`.

---

## "EXPLORE PROJECT" MODAL (shared template for both)
Open as a full-height centred modal over a dimmed, blurred background; close with the X button, Esc, or a click outside; trap focus; lock page scroll; use `#sig` and `#midnight-annies` URL hashes so a project can be linked directly. Layout, top to bottom (keep the style of the current modal):
1. **Breadcrumb line:** pink "Web Development" · project type · status badge. Then the large title and a monospace "Tools & Technologies" line (from the `tools` config).
2. **Action bar (white rounded panel), three buttons:** `View GitHub Repository` (GitHub icon, primary, opens in a new tab with `rel="noopener noreferrer"`), `Visit Live Site` / `Open Live Preview` (secondary), and `Read README` (jumps to the README tab).
3. **Two columns:** Project Overview | Business Problem / Objective.
4. **Design & Build Decisions:** the five numbered pink steps.
5. **At a glance:** the four stat tiles (big monospace number, small label).
6. **Tabs** (accessible tab list, keyboard navigable): `Screens` · `Structure` · `What I Built` · `Case Study` · `README`.
   - **Screens:** responsive grid of the section screenshots with the captions above; click opens a lightbox with arrow-key navigation and Esc to close; lazy-load images with meaningful `alt` text. This is the default tab.
   - **Structure:** the site map / service lines (SIG) or visitor journeys (Midnight Annie's) image, plus the design-language image (colours, type, components).
   - **What I Built:** the two-column table and the Skills tags.
   - **Case Study:** embedded PDF viewer (`<object>` with a fallback link) of `assets/<project>/case-study.pdf`, a one-page-to-four-page summary of problem, structure, design decisions and screens, plus a "Download PDF" button. Hide this tab if the file does not exist. PDF loads only when the tab opens.
   - **README:** the project README rendered as static HTML in a scrollable box, with a "Read on GitHub" link.
7. **Skills demonstrated:** row of small monospace tags.
8. **Modal footer:** "← Previous project / Next project →" buttons that cycle between the 2 projects.

## WHAT RECRUITERS SEE (priority order, keep this hierarchy)
1. In 5 seconds, on the card: real client, real purpose, status badge, clear tools.
2. In 30 seconds, in the modal: the live link, the GitHub button, the problem and the five design decisions.
3. In 2 minutes: the screen gallery, the structure diagrams and the case-study PDF.
4. For technical reviewers: the repository and README.

## FILE STRUCTURE
```
assets/
  sig/               screens/01…18.jpg  site_map.png  service_lines.png  design_language.png  banner.jpg  readme.html  case-study.pdf
  midnight-annies/   screens/01…16.jpg  visitor_journeys.png  design_language.png  banner.jpg  readme.html  case-study.pdf
```
Put all project text in one JS data object (`webProjects = [ {id, label, title, description, tools, status, liveUrl, githubUrl, readmeUrl, steps, built, facts, skills, screens, …}, … ]`) and render the cards, filters, stat panel and modals from it, so Marc can edit text without touching the markup.

## QUALITY BAR
- Mobile first: one column on phones, two on tablet and desktop; the modal is full screen on phones.
- Accessible: semantic headings, `aria-modal`, visible focus rings, contrast of at least 4.5:1, `prefers-reduced-motion` respected.
- Fast: no layout shift, lazy-loaded images, PDFs loaded only when their tab is opened.
- Subtle motion only (fade and 8px rise on open, hover lift on cards). No confetti, no stock illustrations.
- Before finishing, re-read the 5 hard rules and check that every number and claim on the page appears in this prompt.

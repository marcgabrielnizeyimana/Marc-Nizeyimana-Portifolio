# PROMPT — Portfolio "Projects" section (Data Analytics): 3 projects only

## ROLE AND SCOPE
You are editing the existing portfolio website of Marc Gabriel Nizeyimana (aspiring Data Analyst and web developer, Maputo, Mozambique). Change ONLY the **Projects → Data Analytics** section and the pop-up opened by each card's **"Explore Project"** button. Do not change the rest of the site. Keep the current visual language: light grey/white soft cards with rounded corners and soft shadows, pink accent (#ff2e63-like), dark navy text, monospace font for tags and tool lists, a small pink icon per card, numbered pink "01." methodology steps. Use plain HTML, CSS and vanilla JavaScript only (no frameworks, no CDN dependencies). The result must not look AI-generated or templated.

## HARD RULES (read twice)
1. The section contains **exactly 3 projects**, in this order. Delete every other card, including the placeholder "Financial Performance Analysis / FP&A Variance Matrix" and any "Coming soon" cards.
2. **Use only the facts written in this prompt.** Never invent numbers, clients, results, links, testimonials or screenshots. Where something is unknown, leave a visible `[ADD: …]` placeholder in the code as an HTML comment, and hide the element until it is filled.
3. **Honest roles.** Projects 1 and 2 are entirely Marc's own work. Project 3 is a client deliverable written by another author: Marc's role was **graphic design and layout only** (his name is credited exactly that way in the report). Never describe Project 3 as Marc's analysis, and never put Marc's name as its author.
4. Project 1 uses a **synthetic dataset created for the study**, with injected errors and a known answer key. Say this clearly in the modal ("synthetic data, clearly labelled"). Do not call it real company data.
5. Show skill levels as words, never as percentages.

---

## THE 3 PROJECTS (order = strongest first)

### PROJECT 1 — Data Cleaning Case Study
- **Card label:** `Data Quality & Cleaning · Completed Case Study`
- **Title:** From 5,210 Raw Orders to a Trusted Dataset
- **Card description:** A reproducible SQL and Excel pipeline that cleans a deliberately messy orders dataset and proves its accuracy against a known answer key.
- **Card mini-panel (3 stat tiles):** `4,904` clean orders · `14/14` validation rules passed · `99.82%` cell accuracy
- **Card footer tags:** SQL · SQLite · Excel · Data Quality
- **Card status:** Completed Case Study
- **Business problem:** Dirty data gives wrong business answers. On the raw file, a naive query finds only 51% of March orders and 91.7% of true revenue, because dates, cities, products and payment methods are written many different ways and duplicates inflate counts.
- **Methodology (numbered):**
  1. Profiled the raw table with 12 SQL queries (formats, missing values, distinct spellings, duplicates).
  2. Built a staged SQL pipeline: de-duplicate → standardise text → parse types and dates → apply business rules and recover values (e.g. total = quantity × price × (1 − discount)) → quarantine rows that cannot be trusted.
  3. Replaced inconsistent spellings with lookup mapping tables (cities 77 → 10, products 124 → 20) and used the product catalogue as the source of truth.
  4. Logged every fix (18,575 logged fixes touching 4,958 orders) and kept invalid rows in a quarantine table instead of deleting them silently.
  5. Validated with 14 rules and measured accuracy against the answer key. Rebuilt the before/after numbers in Excel (about 10,000 formulas, 0 errors).
- **Key results (stat tiles):** 5,210 raw rows → 5,000 unique (210 duplicates: 150 exact, 60 near) → 96 quarantined → **4,904 clean** · **99.82%** cell accuracy (68,532 of 68,656 cells) · 11 of 14 fields at 100% · **14/14** rules pass · clean revenue within about 3% of the truth (7,935,856 vs 8,087,879 MZN).
- **Honest limitation to show:** payment method is 98.80% accurate (59 left as "Unknown") and delivery date 99.02% (48 gaps) — rows were flagged, not guessed.
- **Skills demonstrated:** SQL (CTEs, window functions, constraints), data profiling, data quality rules, Excel modelling, documentation.
- **Deliverables inside the modal:** Word report (34 pages, 26 tables, 10 figures), chart gallery (pick these 6: pipeline funnel, missing values before/after, distinct spellings, validation rules, impact on business numbers, accuracy vs truth), Excel workbook download (10 sheets), README, presentation, GitHub button.

### PROJECT 2 — Mozambique Digital Connectivity & Economy (2000–2024)
- **Card label:** `Macroeconomic & Telecom Data Analysis · Completed Case Study`
- **Title:** Mozambique Digital Connectivity & Economy (2000–2024)
- **Card description:** SQLite and Excel cross-checked analysis of 25 years of World Bank internet, mobile, GDP and electricity indicators for Mozambique.
- **Mini-panel:** keep the existing two tiles `+12.1% Internet / yr (2010–24)` and `+5.1% GDP / yr (2010–24)`, plus the line "11 SQLite queries · 230 Excel formulas · 6 charts".
- **Footer tags:** SQL · SQLite · Excel · World Bank Data
- **Keep the existing modal text** (Project Overview, Business Problem / Objective, and the three methodology steps already on the site: 11 SQL queries with CTEs, window functions, joins and correlation; the Excel rebuild with 230 formulas and 6 charts using INDEX/MATCH, AVERAGEIFS and CORREL; the SQLite-vs-Excel cross-check). Add steps 4–5 below.
  4. Cross-checked 12 headline metrics in both tools; results were identical.
  5. Audited data quality and flagged anomalies instead of hiding them (e.g. the mobile subscription series falls from 75.8 per 100 in 2015 to 42.2 in 2017).
- **Key results (stat tiles):** internet users 0.11 → 20.5 per 100 people (2000 → 2024), about 7.1 million people · internet grew 12.1% a year versus 5.1% for GDP · GDP per capita $327 → $657 over the period, with a 37% fall between 2014 and 2016 · electricity access 24.3% → 36.9% (2017–2024) while about 21.9 million people still lack power · internet gains slowed to +0.98 points in 2023 and +0.58 in 2024.
- **Skills demonstrated:** SQL analysis, time-series and growth-rate (CAGR) analysis, correlation, Excel formulas, cross-tool validation, data storytelling.
- **Deliverables inside the modal:** Word report (27 pages, 20 tables, 9 figures), chart gallery (pick these 6: internet vs mobile, GDP per capita, yearly internet gain, internet vs GDP per capita, electricity access, CAGR comparison), Excel workbook download (6 sheets), README, presentation, GitHub button.

### PROJECT 3 — Integrated Market Study: Sellers and Consumers (Cabo Delgado & Nampula)
- **Card label:** `Market Research Reporting · Client Deliverable`
- **Title:** Integrated Market Study: Sellers and Consumers
- **Card description:** Report design and layout for a food-systems market study of four Mozambican markets, prepared by DeepQ for Global Alliance for Improved Nutrition (GAIN) Mozambique.
- **Role badge (prominent, on the card and in the modal):** `My role: Graphic design & layout`
- **Mini-panel (3 stat tiles about the study, labelled "About the study"):** `4` markets · `108` sellers + `96` consumers surveyed · `10` study areas
- **Footer tags:** Report Design · Data Visualisation · Tables & Figures · Client Delivery
- **What to say about the project:** Narrative report with a seller survey, a consumer survey and qualitative interviews across four markets (Belenenses, Eduardo Mondlane, Mecufi, Muxara), organised into ten study areas, with an evidence-strength rating per area and a triangulation of survey and qualitative findings. The report headline: infrastructure is largely in place but much buying and selling still happens outside market buildings, so customer flow is the main constraint; existing cold storage should be audited before new refrigeration investment.
- **What Marc did (write exactly this, nothing more):** designed the report's layout and visual system — cover, table of contents, 23 tables, 14 figures, 3 photo placements, technical sheet, acronym list and annexes — so that a dense analytical report stays readable for programme staff and donors. `[ADD: any analysis, chart or table work you personally did, in one sentence — otherwise leave this out]`
- **Why it belongs in a Data Analytics portfolio:** shows he works with real survey data, understands how findings, evidence strength and limitations are communicated to decision-makers, and delivers to a client standard.
- **Skills demonstrated:** report design, data visualisation layout, structuring analytical writing, working with a research team, attention to detail.

#### CONFIDENTIALITY SWITCH FOR PROJECT 3 (important)
This is a client document. Add one config constant at the top of the script: `const PROJECT3_PUBLIC_ACCESS = false;`
- `false` (default): the modal shows only the role description, the study facts above, "design decisions" text (hierarchy, colour, tables, figure style), and a clear note "Full report available on request, shared with permission of the client." No report download, no embedded PDF, no data charts, no GitHub button. Use at most the cover page image if `[ADD: cover image approved by DeepQ]` exists.
- `true` (only after DeepQ and GAIN Mozambique give written permission): also show an embedded PDF viewer of the approved version, a gallery of selected pages, and a "Download PDF" button.
- Never offer the Word file of Project 3 for download in either mode.

---

## "EXPLORE PROJECT" MODAL (shared template for all 3)
Open as a full-height centred modal over a dimmed, blurred background; close with an X button, the Esc key and a click outside; trap focus while open; lock page scroll; use `#project-name` URL hashes so a project can be linked directly. Layout, top to bottom (keep the style of the current modal):
1. **Breadcrumb line:** pink "Data Analytics" · project type · status. Then the large title and a monospace "Tools & Technologies" line.
2. **Action bar (white rounded panel):** `View GitHub Repository` button (GitHub icon, opens in a new tab with `rel="noopener noreferrer"`), plus `Download Report (Word)` and `Download Workbook (Excel)` where applicable. Projects 1 and 2 get the GitHub button. GitHub URLs: `[ADD: https://github.com/marcgabrielnizeyimana/data-cleaning-case-study]` and `[ADD: https://github.com/marcgabrielnizeyimana/mozambique-digital-economy]`. Project 3 has no GitHub button.
3. **Two columns:** Project Overview | Business Problem / Objective.
4. **Project Methodology:** numbered pink steps as listed above.
5. **Key Results:** a row of stat tiles (big monospace number, small label), then the one honest limitation line where given.
6. **Tabs under Key Results** (accessible tab list, keyboard navigable): `Report` · `Charts` · `Presentation` · `README`.
   - **Report:** embedded PDF viewer (`<iframe>` or `<object>` with a fallback link) of `assets/<project>/report.pdf`, a "Download Word (.docx)" button, and a one-line summary of the report (pages, tables, figures).
   - **Charts:** responsive grid of the chosen charts with captions; click opens a lightbox with arrow-key navigation and Esc to close; lazy-load images with meaningful `alt` text.
   - **Presentation:** embedded PDF slide viewer of `assets/<project>/presentation.pdf` (8 slides: problem, data, method, key findings, charts, validation, limitations, next steps). Hide this tab if the file does not exist. Not used for Project 3.
   - **README:** the project README rendered as static HTML inside a scrollable box, with a "Read on GitHub" link. Hide this tab for Project 3.
7. **Skills demonstrated:** row of small monospace tags.
8. **Footer of modal:** "← Previous project / Next project →" buttons that cycle through the 3 projects.

## FILE STRUCTURE
```
assets/
  data-cleaning/   report.pdf  report.docx  workbook.xlsx  presentation.pdf  readme.html  charts/01.png … 06.png
  mozambique/      report.pdf  report.docx  workbook.xlsx  presentation.pdf  readme.html  charts/01.png … 06.png
  market-study/    cover.jpg   (everything else only if PROJECT3_PUBLIC_ACCESS = true)
```
Put all project text in one JS data object (`projects = [ {id, label, title, …}, … ]`) and render cards and modals from it, so Marc can edit text without touching the markup.

## QUALITY BAR
- Mobile first: cards in one column on phones, two on tablets, three on desktop; the modal becomes full screen on phones.
- Accessible: semantic headings, `aria-modal`, visible focus rings, text contrast of at least 4.5:1, `prefers-reduced-motion` respected.
- Fast: no layout shift, images lazy-loaded, PDFs loaded only when their tab is opened.
- Subtle motion only (fade and 8px rise on open, hover lift on cards). No confetti, no gradients-on-gradients, no stock illustrations.
- Before finishing, re-read the 4 hard rules above and check that every number on the page appears in this prompt.

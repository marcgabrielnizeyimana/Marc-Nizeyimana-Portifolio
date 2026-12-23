import { Project, WebScreenItem } from './types';

/**
 * Single centralized tools config for both Web Development projects.
 * [CONFIRM: exact stack used; edit here only]
 */
export const WEB_DEFAULT_TOOLS: string[] = ['HTML', 'CSS', 'JavaScript'];

const SIG_SCREENS: WebScreenItem[] = [
  { id: '01', filename: '01_home_hero.jpg', group: 'Home (01–06)', caption: 'Home — Hero (Nós gerimos a complexidade por si.)', src: '/assets/aistudio/01_home_hero_620bb2e6.jpg', alt: 'SIG corporate website home page hero section' },
  { id: '02', filename: '02_home_company.jpg', group: 'Home (01–06)', caption: 'Home — Company (Soluções Integradas sob Rigorosa Supervisão)', src: '/assets/aistudio/02_home_company_ecb58d70.jpg', alt: 'SIG corporate website company introduction section' },
  { id: '03', filename: '03_home_problem.jpg', group: 'Home (01–06)', caption: 'Home — Problem (Cansado de lidar com oficinas informais...)', src: '/assets/aistudio/03_home_problem_3ba4fd16.jpg', alt: 'SIG corporate website problem statement section' },
  { id: '04', filename: '04_home_services.jpg', group: 'Home (01–06)', caption: 'Home — Services (Four service cards)', src: '/assets/aistudio/04_home_services_3f91391a.jpg', alt: 'SIG corporate website overview of the four service lines' },
  { id: '05', filename: '05_home_process.jpg', group: 'Home (01–06)', caption: 'Home — Process (Four-step method)', src: '/assets/aistudio/05_home_process_b8f1fe5a.jpg', alt: 'SIG corporate website four-step supervised process section' },
  { id: '06', filename: '06_home_cta.jpg', group: 'Home (01–06)', caption: 'Home — CTA Band (WhatsApp & Call)', src: '/assets/aistudio/06_home_cta_69174c7b.jpg', alt: 'SIG corporate website call-to-action band with WhatsApp and call buttons' },
  { id: '07', filename: '07_about_hero.jpg', group: 'About (07–08)', caption: 'About — Hero (Sobre a SIG, SA)', src: '/assets/aistudio/07_about_hero_66f5be43.jpg', alt: 'SIG corporate website about page hero section' },
  { id: '08', filename: '08_about_story.jpg', group: 'About (07–08)', caption: 'About — Story & Ethical Commitment (Parceiro Estratégico Corporativo)', src: '/assets/aistudio/08_about_story_9354c4ce.jpg', alt: 'SIG corporate website about page story and ethical commitment section' },
  { id: '09', filename: '09_care_auto.jpg', group: 'Care Auto (09–10)', caption: 'Care Auto — Hero (O teu carro tem um problema. O teu tempo não.)', src: '/assets/aistudio/09_care_auto_54c25ca8.jpg', alt: 'SIG Care Auto service page hero section' },
  { id: '10', filename: '10_care_auto_services.jpg', group: 'Care Auto (09–10)', caption: 'Care Auto — Services checklist', src: '/assets/aistudio/10_care_auto_services_a3c82ec0.jpg', alt: 'SIG Care Auto service page checklist of included services' },
  { id: '11', filename: '11_procurement.jpg', group: 'Procurement (11–12)', caption: 'Procurement — Hero (A tua empresa precisa de peças. A tua operação não pode parar.)', src: '/assets/aistudio/11_procurement_1292f664.jpg', alt: 'SIG Procurement & Logistics service page hero section' },
  { id: '12', filename: '12_procurement_services.jpg', group: 'Procurement (11–12)', caption: 'Procurement — Services & international channels', src: '/assets/aistudio/12_procurement_services_6c5cc017.jpg', alt: 'SIG Procurement & Logistics services and international sourcing channels' },
  { id: '13', filename: '13_property.jpg', group: 'Property Management (13–14)', caption: 'Property Management — Hero (A tua infraestrutura exige manutenção. A tua equipa exige foco.)', src: '/assets/aistudio/13_property_9d70cffe.jpg', alt: 'SIG Property Management service page hero section' },
  { id: '14', filename: '14_property_services.jpg', group: 'Property Management (13–14)', caption: 'Property Management — Services checklist', src: '/assets/aistudio/14_property_services_c96c2717.jpg', alt: 'SIG Property Management service page checklist of included services' },
  { id: '15', filename: '15_business_hub.jpg', group: 'Business Hub (15–16)', caption: 'Business Hub — Hero (O teu dia-a-dia exige flexibilidade. O teu negócio exige prestígio.)', src: '/assets/aistudio/15_business_hub_b94ea2e4.jpg', alt: 'SIG Business Hub service page hero section' },
  { id: '16', filename: '16_business_hub_amenities.jpg', group: 'Business Hub (15–16)', caption: 'Business Hub — Amenities & conveniences', src: '/assets/aistudio/16_business_hub_amenities_2b74fffb.jpg', alt: 'SIG Business Hub amenities and workspace conveniences' },
  { id: '17', filename: '17_contact.jpg', group: 'Contact (17)', caption: 'Contact — Sede de Operações & general contact form', src: '/assets/aistudio/17_contact_a443886d.jpg', alt: 'SIG corporate website contact page and service request form' },
  { id: '18', filename: '18_footer.jpg', group: 'Footer (18)', caption: 'Footer — Shared dark footer', src: '/assets/aistudio/18_footer_c56ae2da.jpg', alt: 'SIG corporate website shared dark footer' },
];

const MIDNIGHT_ANNIES_SCREENS: WebScreenItem[] = [
  { id: '01', filename: '01_hero.jpg', group: 'Hero (01)', caption: 'Hero (The Perfect Space To Enjoy Fantastic Food & Drinks)', src: '/assets/aistudio/01_hero_d395fa72.jpg', alt: "Midnight Annie's restaurant website hero section" },
  { id: '02', filename: '02_categories.jpg', group: 'Menu (02–03)', caption: 'Menu — Categories (8 menu categories)', src: '/assets/aistudio/02_categories_ee420f03.jpg', alt: "Midnight Annie's menu categories strip" },
  { id: '03', filename: '03_menu.jpg', group: 'Menu (02–03)', caption: 'Menu — Filterable grid (Discover Our Menu)', src: '/assets/aistudio/03_menu_195b3aed.jpg', alt: "Midnight Annie's filterable menu grid with quick view and add-to-order buttons" },
  { id: '04', filename: '04_takeout.jpg', group: 'Takeout (04)', caption: 'Takeout (Simple Way to Order Your Food Faster)', src: '/assets/aistudio/04_takeout_94cf9891.jpg', alt: "Midnight Annie's online takeout and pickup banner" },
  { id: '05', filename: '05_about_services.jpg', group: 'About & services (05)', caption: 'About & services (Restaurant, Cocktail Bar & Live Music)', src: '/assets/aistudio/05_about_services_426dd2d2.jpg', alt: "Midnight Annie's about and services section" },
  { id: '06', filename: '06_featured.jpg', group: 'Featured & promos (06–07)', caption: 'Featured dishes (Guest Favorites)', src: '/assets/aistudio/06_featured_4ec6b9fd.jpg', alt: "Midnight Annie's featured dishes carousel" },
  { id: '07', filename: '07_promos.jpg', group: 'Featured & promos (06–07)', caption: 'Promos (Steaks & BBQ · Craft Cocktails)', src: '/assets/aistudio/07_promos_e4514864.jpg', alt: "Midnight Annie's Steaks & BBQ and Craft Cocktails promo cards" },
  { id: '08', filename: '08_reservation.jpg', group: 'Reservation (08)', caption: 'Reservation (Reserve a Table form)', src: '/assets/aistudio/08_reservation_86afbf8b.jpg', alt: "Midnight Annie's table reservation panel" },
  { id: '09', filename: '09_live_music.jpg', group: 'Live music (09–10)', caption: 'Live music — Posters (Live Music & Coastal Vibe)', src: '/assets/aistudio/09_live_music_5fa2a8fc.jpg', alt: "Midnight Annie's weekend live music posters" },
  { id: '10', filename: '10_events_detail.jpg', group: 'Live music (09–10)', caption: 'Live music — Event cards & schedules', src: '/assets/aistudio/10_events_detail_5ef7e258.jpg', alt: "Midnight Annie's live music event detail cards and schedules" },
  { id: '11', filename: '11_accessibility.jpg', group: 'Accessibility (11)', caption: 'Accessibility (Parking, Entrance, Seating & Restrooms)', src: '/assets/aistudio/11_accessibility_69fb8658.jpg', alt: "Midnight Annie's accessibility features cards" },
  { id: '12', filename: '12_testimonials.jpg', group: 'Reviews (12)', caption: 'Reviews (Our Customer Feedbacks)', src: '/assets/aistudio/12_testimonials_7dd177eb.jpg', alt: "Midnight Annie's guest reviews slider and rating card" },
  { id: '13', filename: '13_location_hours.jpg', group: 'Location & hours (13)', caption: 'Location & hours (46 Main St & Google Map)', src: '/assets/aistudio/13_location_hours_e8357519.jpg', alt: "Midnight Annie's address, weekly hours, and embedded Google Map" },
  { id: '14', filename: '14_faq.jpg', group: 'FAQ (14)', caption: 'FAQ (Everything You Need to Know)', src: '/assets/aistudio/14_faq_bfaa3045.jpg', alt: "Midnight Annie's FAQ accordion section" },
  { id: '15', filename: '15_instagram.jpg', group: 'Community & footer (15–16)', caption: 'Community (@MIDNIGHTANNIES Instagram wall)', src: '/assets/aistudio/15_instagram_4fefb676.jpg', alt: "Midnight Annie's Instagram community photo gallery" },
  { id: '16', filename: '16_footer.jpg', group: 'Community & footer (15–16)', caption: 'Footer (VIP Club newsletter, hours & contact)', src: '/assets/aistudio/16_footer_3e4bc2ef.jpg', alt: "Midnight Annie's dark footer with newsletter sign-up, navigation, and hours" },
];

/**
 * Single centralized data object for the 2 Web Development client projects (SIG first, Midnight Annie's second).
 * Edit project text or stack here without touching component markup.
 */
export const WEB_PROJECTS: Project[] = [
  {
    id: 'sig',
    title: 'SIG — Integrated Operations Management',
    division: 'web',
    category: 'Corporate Website',
    cardLabel: 'Corporate Website · Client Project',
    cardHeaderLeft: 'SIG, SA · Corporate Website',
    cardHeaderRight: '7 pages · PT',
    cardMiniTiles: [
      'Care Auto',
      'Procurement & Logistics',
      'Property Management',
      'Business Hub',
    ],
    status: 'Client project · In use',
    shortDescription:
      'A seven-page corporate website for SIG, SA, a Mozambican company that manages vehicles, purchasing, properties and office space for businesses, NGOs, expatriates and private clients. It explains four complex services in plain language and turns visitors into service requests.',
    overview:
      'I designed and built the website for SIG, SA (Serviços Integrados de Gestão Operacional). The page copy is in Portuguese. The site has seven pages: Home, About, Care Auto, Procurement, Property Management, Business Hub and Contact, with a shared header and footer and an active-menu state.',
    objective:
      'SIG offers four different services, which is hard to explain in one site. The goal was to make a complicated, multi-service company easy to understand and easy to hire. One message repeats on every page: "Nós gerimos a complexidade por si." (We manage the complexity for you.)',
    methodology: [],
    designSteps: [
      {
        title: 'One message, many pages.',
        body: 'The same sentence ends every page so the brand promise is remembered.',
      },
      {
        title: 'Problem first.',
        body: "Each service page opens with the customer's problem in plain words, then the promise, then a clear list of what is included.",
      },
      {
        title: 'A colour per service.',
        body: 'A soft tint and icon colour tells a visitor which service they are reading, without a label.',
      },
      {
        title: 'Always a next step.',
        body: '"Request service" buttons within one scroll, WhatsApp and click-to-call, and a contact form with name or organisation, phone, email, city, client type, service of interest, message and a privacy-consent checkbox.',
      },
      {
        title: 'Trust signals.',
        body: 'An ethical-commitment card, an explanation of the supervised process, a four-step method (Get in touch → Assessment and planning → Controlled execution → Delivery and report) and full contact details on every page.',
      },
    ],
    builtTable: [
      {
        area: 'UI design',
        details: 'layouts, colour, type, spacing, icons per service',
      },
      {
        area: 'Front-end development',
        details:
          'seven linked pages, shared header and footer, active-menu state, photo slideshows on service pages, scroll-reveal animations, contact form with required fields',
      },
      {
        area: 'Content structure',
        details: 'one page per service: problem, promise, checklist',
      },
      {
        area: 'Conversion design',
        details: 'request buttons, WhatsApp, call, form',
      },
      {
        area: 'Delivery',
        details: 'built for a live business and deployed for client use',
      },
    ],
    keyFeatures: [],
    keyResultStats: [
      { value: '7', label: 'pages', accent: true },
      { value: '4', label: 'services' },
      {
        value: '4',
        label: 'conversion paths (request buttons, WhatsApp, click-to-call, contact form)',
        accent: true,
      },
      { value: '1', label: 'message repeated site-wide' },
    ],
    skillsDemonstrated: [
      'Web design',
      'Front-end development',
      'UI components',
      'Information architecture',
      'Conversion-focused design',
      'Forms and UX',
      'B2B copy structure',
      'Working with a client',
      'Deployment',
    ],
    technologies: [...WEB_DEFAULT_TOOLS],
    projectUrl: 'https://sigmz.com/',
    liveButtonLabel: 'Visit Live Site',
    githubUrl: 'https://github.com/marcgabrielnizeyimana/SIG',
    readmeUrl: 'https://github.com/marcgabrielnizeyimana/SIG/blob/main/README.md',
    assets: {
      folder: 'sig',
      bannerImagePath: '/assets/aistudio/banner_0b777ef6.jpg',
      caseStudyPdfPath: '/assets/sig/case-study.pdf',
      readmeHtmlPath: '/assets/aistudio/README_0a428ee9.md',
      screens: SIG_SCREENS,
      structureVisuals: [
        {
          id: 'site-map',
          title: 'Site Map',
          caption: 'Seven pages, one menu. Every page ends with the same call to action.',
          src: '/assets/aistudio/site_map_76032dcd.png',
          alt: 'Site map diagram showing the seven pages of the SIG corporate website',
        },
        {
          id: 'service-lines',
          title: 'Service Lines',
          caption: 'Four service lines, one point of contact',
          src: '/assets/aistudio/service_lines_8aac7ffd.png',
          alt: 'Diagram of the four SIG service lines: Care Auto, Procurement & Logistics, Property Management, and Business Hub',
        },
        {
          id: 'design-language',
          title: 'Design Language',
          caption: 'Colours, type, and UI components sampled from the published design',
          src: '/assets/aistudio/design_language_a1c4b3ed.png',
          alt: 'SIG design language sheet showing colours, typography, and UI components',
        },
      ],
    },
    screenshots: [],
    visualTheme: 'sig-ops',
    createdAt: '2026-01-15T10:00:00.000Z',
    updatedAt: '2026-06-01T10:00:00.000Z',
  },
  {
    id: 'midnight-annies',
    title: "Midnight Annie's — Restaurant & Cocktail Bar",
    division: 'web',
    category: 'Restaurant & Bar Website',
    cardLabel: 'Restaurant & Bar Website · Client Project',
    cardHeaderLeft: "Midnight Annie's · Restaurant Website",
    cardHeaderRight: 'EN · FR',
    cardMiniTiles: [
      'Order takeout',
      'Reserve a table',
      'Live music',
      'Plan a visit',
    ],
    status: 'Client project · Live preview',
    shortDescription:
      'A complete website for a restaurant, cocktail bar and live-music venue in Winnipeg Beach, Manitoba: filterable menu and takeout ordering, table reservations, live-music events, accessibility information, and everything a guest needs to plan a visit. Available in English and French.',
    overview:
      "I designed and built the website for Midnight Annie's, a restaurant, cocktail bar and live-music venue at 46 Main St, Winnipeg Beach, Manitoba. The page has 16 sections, from the hero to the footer, with a language switch (English/French) in the header.",
    objective:
      'Turn visitors into diners: order takeout, book a table, or come to a live-music night. Guests include locals, beachgoers and visitors across Manitoba, including people with accessibility needs.',
    methodology: [],
    designSteps: [
      {
        title: 'Food first.',
        body: 'Large photography leads every section, so the site sells the experience before it explains it.',
      },
      {
        title: 'One accent colour.',
        body: 'Gold marks everything clickable or important (buttons, labels, ratings), so guests learn where to look.',
      },
      {
        title: 'Calm structure.',
        body: 'Every section follows one pattern: small gold label, serif heading, thin divider, short intro, content.',
      },
      {
        title: 'Organised around guest goals.',
        body: "Order, reserve, see what's on, plan the visit — not around the restaurant's internal structure.",
      },
      {
        title: 'Practical information is never hidden.',
        body: 'Phone, hours and address appear in the top bar, the reservation panel, the location section and the footer. Accessibility has its own section, "Designed for Every Guest".',
      },
    ],
    builtTable: [
      {
        area: 'UI design',
        details: 'layout, colour, type, spacing, cards, buttons, section rhythm',
      },
      {
        area: 'Front-end development',
        details:
          'filterable menu tabs, carousel and testimonial slider, FAQ accordion, reservation form, cart-style order buttons, language switch',
      },
      {
        area: 'Content structure',
        details: 'menu, events, hours and accessibility details turned into scannable sections',
      },
      {
        area: 'Integrations',
        details: 'embedded Google Map with directions, social links, newsletter sign-up',
      },
      {
        area: 'Delivery',
        details: 'built for a live business and deployed on Vercel for preview',
      },
    ],
    keyFeatures: [],
    keyResultStats: [
      { value: '16', label: 'page sections', accent: true },
      { value: '2', label: 'languages (EN, FR)' },
      { value: '8', label: 'menu categories', accent: true },
      { value: '4', label: 'ways to act (order, reserve, live music, visit)' },
    ],
    skillsDemonstrated: [
      'Web design',
      'Front-end development',
      'UI components',
      'Information architecture',
      'Accessibility-minded content',
      'Forms and UX',
      'Working with a client',
      'Deployment (Vercel)',
    ],
    technologies: [...WEB_DEFAULT_TOOLS],
    projectUrl: 'https://midnight-annie-s.vercel.app/',
    liveButtonLabel: 'Open Live Preview',
    liveNote: 'Provisional preview deployment; the client uses the site.',
    githubUrl: 'https://github.com/marcgabrielnizeyimana/Midnight-Annie-s',
    readmeUrl:
      'https://github.com/marcgabrielnizeyimana/Midnight-Annie-s/blob/main/README.md',
    assets: {
      folder: 'midnight-annies',
      bannerImagePath: '/assets/aistudio/banner_7f1d8e86.jpg',
      caseStudyPdfPath: '/assets/midnight-annies/case-study.pdf',
      readmeHtmlPath: '/assets/aistudio/README_2e19d4e7.md',
      screens: MIDNIGHT_ANNIES_SCREENS,
      structureVisuals: [
        {
          id: 'visitor-journeys',
          title: 'Visitor Journeys',
          caption: 'Four visitors, four short paths',
          src: '/assets/aistudio/visitor_journeys_54e9604d.png',
          alt: "Diagram mapping visitor journeys across Midnight Annie's website",
        },
        {
          id: 'design-language',
          title: 'Design Language',
          caption: 'Warm, editorial and quiet: gold on cream and charcoal, with a classic serif for headings.',
          src: '/assets/aistudio/design_language_c7d680d6.png',
          alt: "Midnight Annie's design language sheet showing gold accent, serif headings, and UI components",
        },
      ],
    },
    screenshots: [],
    visualTheme: 'midnight-annies',
    createdAt: '2026-02-01T10:00:00.000Z',
    updatedAt: '2026-06-01T10:00:00.000Z',
  },
];

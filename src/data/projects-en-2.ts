import { CaseStudy } from '../types';

export const caseStudiesEn2: Record<string, CaseStudy> = {
  myvisor: {
    id: 'myvisor',
    title: 'MyVisor',
    subtitle: 'Markdown reader focused on the reading experience',
    year: '2026',
    chapterNumber: '09',
    tagline:
      'A Markdown reader deployed as a web app. Read documents from a public library without registration, or open local files with the File System Access API. An editorial, private, frictionless experience.',
    type: 'tool',
    url: 'https://my-visor.vercel.app/',
    pointOfDeparture: `Most tools that use Markdown were designed strictly for writing, not for extended reading. Obsidian, Notion, VS Code, and Typora work, but they share the same problems: overly cluttered interfaces, too many distracting visual controls, excessive focus on code editing, and little attention to reading ergonomics. I wanted to be able to read my programming notes from any device without installing anything. Open a URL, see my notes, and have the reading experience be as comfortable as a book. And as a bonus, if someone else visited the link and found it useful, they could learn.`,
    investigation: `I reviewed alternatives like Obsidian, Typora, Notion, VitePress, Docusaurus, and EPUB readers. I observed that reading was always a secondary function behind the text editor. Almost all solutions stored data on external servers or required telemetry. And the visual design of Markdown readers was extremely generic: flat white backgrounds, standard fonts, and rigid layouts. I understood the problem wasn't Markdown itself, but the reading experience. I wanted to build something that treated text with the visual respect of an editorial publication.`,
    insight: `When the product exists to consume content, design ceases to be decoration and becomes pure functionality. I decided to design a solution based on three non-negotiable principles: absolute privacy (files never leave the browser), ergonomic extended reading (controlled typography, rhythm, contrast, and line width), and radical simplicity (zero backend, zero accounts, instant loading). The experience didn't need features. It needed atmosphere and focus.`,
    options: [
      {
        title: 'Obsidian plugin',
        text: 'Great ecosystem, but the interface is focused on editing and has telemetry. Reading still felt like a secondary function.',
      },
      {
        title: 'Custom Typora theme',
        text: "Good reading experience, but it is paid and doesn't allow opening full local folders for smooth navigation between documents.",
      },
      {
        title: 'Custom web app with Vanilla JS',
        text: 'Absolute design control. 100% verifiable privacy. Experience designed exclusively for reading. No external dependencies.',
      },
    ],
    decision: `I built MyVisor as a Vanilla JS SPA deployed on Vercel. For my own programming notes I set up a public library with statically served documents: I access it from anywhere and I'm already reading. For local files I used the File System Access API, which allows opening folders directly from the browser. And for Firefox or Safari, which don't support that API, I added a fallback to upload a single .md file. From a design standpoint, I adopted a classic editorial aesthetic: warm dark palette, subtle golden accents, serif typography with controlled line width, generous margins, and a subtle progress bar that guides reading without distraction. The entire application fits in just over 300 lines of code and requires no registration or configuration.`,
    workedWell: `The public library achieved exactly what I was looking for: I upload my programming notes, access them from my phone or computer, and read them without friction. Performance is instant since there's no framework runtime or hydration to load. The progress bar, simple but effective, improved the long-form reading experience. And the typographic design with serif fonts and wide margins managed to recreate the physical sensation of reading a book, making long reading sessions pleasant on screen.`,
    tradeoffs: `The File System Access API only works in Chromium-based browsers (Chrome, Edge, Opera, Brave). For Firefox and Safari I added a single-file fallback, but they can't open full folders. Being pure JS without a framework, there's no deep routing, remote persistence, or static typing. The absence of TypeScript was a deliberate decision to keep the code minimal, but it sacrifices robustness. The scope was limited exclusively to reading: no editing, no search within documents, no synchronization. And the public library requires manually regenerating the index every time I add or modify documents.`,
    differentToday: `I would migrate the code to TypeScript to gain robustness without sacrificing the minimal output. I would optimize Highlight.js to load only the languages each document uses, reducing bundle size. And I would add a focus mode that hides all browser chrome for long reading sessions.`,
    criteriaLevel: 'Herramienta Personal',
    criteriaInsight:
      "When the product is reading, design isn't decoration. It's pure functionality.",
    repoFront: 'https://github.com/DanielVega1221/MyVisor',
    tools: ['Vanilla JS', 'Vite', 'File System Access API', 'marked', 'DOMPurify', 'Highlight.js'],
  },
  electropower: {
    id: 'electropower',
    title: 'ElectroPower',
    subtitle: 'Industrial digital presence',
    year: '2025',
    chapterNumber: '10',
    tagline:
      'Design and launch of the first website for an industrial electrical services company, aligning its digital presence with its natural communication channel.',
    metric:
      'Before: no digital presence. After: website with local search positioning and direct WhatsApp flow.',
    type: 'real',
    url: 'https://www.electropowerok.com.ar/',
    pointOfDeparture: `ElectroPower is an industrial electrical services company with extensive experience serving companies like Edenor, Edesur, YPF, and Grupo Galán. Despite its track record and the caliber of its clients, the business practically didn't exist online. They had no website, no portfolio, no professional presence of their own. New clients came exclusively through word of mouth. If someone searched for industrial electrical installation services in their area, the company simply wouldn't appear. We wanted to solve this without imposing a system they wouldn't use.`,
    investigation: `We analyzed local competitors, industrial installers, and contractor technical services in the Northern Zone. We discovered that the majority depended entirely on social media or used outdated WordPress templates. Almost no one showed real completed work: they only listed services in theory. The interfaces were slow, confusing, and poorly optimized for mobile. But the most important insight was understanding that the real channel where all business communication happened (coordination, quotes, inquiries) was WhatsApp. Trying to replace that flow with ticket forms or CRMs would create unnecessary friction. The website shouldn't replace WhatsApp. It should feed it with better-informed clients.`,
    insight: `In the industrial services sector, the real product being sold is trust. The client isn't hiring a website: they're hiring electricians to work on infrastructure that cannot fail. The website, then, had to serve as empirical evidence. It wasn't enough to say "we're reliable": we had to show completed projects and the clients they already worked for (Edenor, Edesur) to build immediate credibility. WhatsApp was the non-negotiable final destination for all contact channels. There was no point in fighting the business's natural flow.`,
    options: [
      {
        title: 'Social media-only campaigns',
        text: 'Advantage: low cost and quick implementation. Disadvantage: no organic visibility on Google, no control over data, and no proprietary institutional presence.',
      },
      {
        title: 'WordPress with a generic template',
        text: 'Advantage: easy content editing. Disadvantage: zero brand differentiation, plugin dependency, and compromised performance.',
      },
      {
        title: 'Custom-built optimized website',
        text: 'Advantage: proprietary corporate identity, absolute code control, optimal local SEO, and structured real portfolio. Disadvantage: longer initial development time.',
      },
    ],
    decision: `We designed and developed a custom website focused on generating immediate trust. We structured the page around a detailed catalog of technical services (installations, industrial maintenance, refrigeration) complemented by a visual portfolio of completed projects with real photographs. We implemented WhatsApp redirection from service CTAs, the contact form, and a persistent floating button. The Hero buttons guide users toward the services and contact sections, where the conversation flows naturally to WhatsApp. To maintain a solid visual experience without penalizing performance, we applied subtle animations with GSAP only on the Hero and contact section, keeping the rest of the site light and fast. The entire website was designed to load quickly and rank well in local searches.`,
    workedWell: `The site dramatically transformed the business's perception, positioning it visually at the level of the large companies it was already serving. The portfolio of completed projects proved to be the highest-converting section: clients could see the quality of the work before reaching out. The WhatsApp flow was adopted immediately with no training needed. And excellent local indexing was achieved, putting the company on the map for relevant searches in its area.`,
    tradeoffs: `By building the site without a CMS, any portfolio update or text change requires developer intervention. It was a deliberate decision for simplicity and performance, but it sacrificed client autonomy. We also didn't integrate heavy analytics scripts to keep performance impeccable, which limits behavioral data collection. And the visual scope was kept conservative: we didn't want to impose an overly "agency" aesthetic on an industrial business where sobriety and seriousness are assets.`,
    differentToday: `I would implement a lightweight headless CMS that doesn't penalize speed but gives the client autonomy to update project photos without depending on us. And I would add a simple analytics panel focused on WhatsApp conversions to measure real ROI without invasive tracking.`,
    criteriaLevel: 'Producción Real',
    criteriaInsight:
      "In industrial services, the website doesn't sell services. It sells the peace of mind that nothing will fail.",
    repoFront: 'https://github.com/uxnicorp/ElectroPower',
    tools: ['React', 'Vite', 'React Router', 'GSAP', 'CSS vanilla', 'WhatsApp'],
  },
  'jimena-vilte': {
    id: 'jimena-vilte',
    title: 'Jimena Vilte Nail Artist',
    subtitle: 'Digital identity and premium landing page for a personal brand',
    year: '2026',
    chapterNumber: '11',
    tagline:
      "How to escape Instagram's visual saturation by designing a minimalist editorial landing page that elevates the perceived value of a personal brand.",
    metric:
      'Before: just Instagram among 500 identical accounts. After: her own editorial landing page that helped raise her rates.',
    type: 'real',
    url: 'https://landing-page-jimena-vitel.vercel.app/',
    pointOfDeparture: `Most nail artists in Argentina compete in the same way: they post hundreds of unsorted photos on Instagram, reply to prices via WhatsApp, and adapt to formats they don't control. Jimena Vilte had a level of service, attention, and quality far above average, but online she looked exactly like everyone else. Her real differentiator was lost in an Instagram feed that rewards volume over depth. It lived in the care, the studio atmosphere, and the complete experience. The challenge wasn't complex features. It was building premium value perception before the first message.`,
    investigation: `I analyzed the competition in Argentina's beauty sector. The professionals shared the same problems: total dependence on Instagram left them at the mercy of the algorithm, they had to explain the same services over and over via WhatsApp, and they competed solely on price because there was no positioning to differentiate them. That's when I understood the website shouldn't compete with Instagram by doing the same thing. Clients already saw hundreds of nail photos there. The website had to tell a different story about what the service experience is like, the care, and the studio atmosphere. It had to elevate the conversation from "how much does it cost?" to "I want to experience that."`,
    insight: `To build a premium brand you have to know how to eliminate. I decided the website shouldn't be a noisy catalog or a poor replica of Instagram on another domain. It had to be built like a high-end lifestyle or fashion publication, with a highly controlled color palette (charcoal, off-white, and beige, escaping the pinks and purples of the sector), breathable visual rhythm with plenty of whitespace, editorial photography of the highest quality, and a serene, exclusive tone of communication. Instagram became the discovery source and the website, the purchase decision destination.`,
    decision: `I designed and developed an editorial landing page with Next.js, React, TypeScript, and Tailwind CSS. No CMS, no e-commerce, no booking system. All the weight of the experience is placed on conveying the ritual and calm of the studio through editorial photography, carefully chosen typography, and smooth scrolling with Lenis. I decided not to publish prices. The idea is for the potential client to first understand what Jimena does, how she works, what atmosphere she has, and only then ask about the cost. I used Framer Motion only for very subtle entrance animations, just enough to give a premium feel without going overboard.`,
    workedWell: `The site transformed Jimena's positioning immediately. It allowed her to raise her rates and attract clients who arrive valuing quality of service ahead of discounts. The minimalist palette and editorial composition stood out radically against the visual saturation of the competition. WhatsApp continued to work as the business's natural operational flow, but with a fundamental difference: clients now arrive qualified, informed, and with clear purchasing intent. The site didn't replace the channel. It improved it.`,
    tradeoffs: `Not publishing prices carries a risk: losing the person who only comes to quickly compare rates and leaves. It's a filter, but also a potential loss. Lenis and Framer Motion add KB weight. It's optimized, but it's noticeable on slow networks. And keeping the site as a static landing page, without a blog or updatable gallery, was intentional, but it leaves Jimena dependent on us for any changes.`,
    differentToday: `I would explore a minimal system of editorial collections or lookbooks so Jimena can keep content fresh without depending on us, but without breaking the visual simplicity that makes the site work. I would also add a visual micro-guide of techniques (Gel, Acrylic, Kapping) to immediately resolve the most repetitive questions that come through WhatsApp.`,
    criteriaLevel: 'Producción Real',
    criteriaInsight:
      "To stand out in an Instagram-saturated market, you don't need more photos. You need to show what the photos don't tell.",
    options: [
      {
        title: 'Rely entirely on Instagram',
        text: "Free, immediate reach, and already ingrained in clients' habits. But it limits the format to what the platform allows, dilutes the brand differentiator, and leaves the business at the mercy of algorithm changes.",
      },
      {
        title: 'Automated online booking system',
        text: 'Very functional from an operational standpoint: it would reduce the burden of manual coordination. But it adds unnecessary technical complexity for a solo business that already runs smoothly via WhatsApp with personalized, close attention.',
      },
      {
        title: 'Editorial landing page with brand focus',
        text: 'Immediate differentiation from the competition, real elevation of perceived value, non-negotiable proprietary channel, and natural flow to WhatsApp with already informed and qualified clients.',
      },
      {
        title: 'Publish prices transparently',
        text: "It would quickly filter out those who can't afford the service, saving time. But it conditions the conversation on price before the client understands the differential value of the experience, technique, and care.",
      },
      {
        title: 'Build an e-commerce with product shop',
        text: 'It would open an additional revenue line with related physical or digital products. But it would divert focus from the main proposition (the premium nail art service) and would require logistics, inventory, and maintenance.',
      },
      {
        title: 'Keep the site as an expanded visual gallery',
        text: "More visual content, higher image density, and more work examples. But it would exactly replicate Instagram's function (where clients already consume that content) without adding the editorial and emotional differentiator.",
      },
      {
        title: 'Add a CMS for content autonomy',
        text: 'It would give Jimena the ability to update photos, texts, and services without depending on the developer. But it adds technical complexity, maintenance costs, and the risk of breaking the editorial visual coherence that makes the site work.',
      },
    ],
    repoFront: 'https://github.com/DanielVega1221/LandingPage-JimenaVitel',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lenis'],
  },
  patagenda: {
    id: 'patagenda',
    title: 'PATAgenda',
    subtitle: 'Teacher disciplinary case agenda',
    year: '2026',
    chapterNumber: '12',
    tagline:
      'Development of a full-stack agenda that accurately models the legal language of the Ministry of Education while prioritizing sensitive data privacy.',
    metric:
      'Before: paper and Excel with no traceability. After: web system with zero missed deadlines.',
    type: 'particular',
    url: 'https://patagenda.vercel.app/',
    pointOfDeparture: `The client supervises teacher disciplinary cases for the Ministry of Education. Her daily work involves coordinating ordinary disciplinary proceedings, abbreviated proceedings, mediations, incompatibilities, hearings, and legal deadlines that stretch over months. Before PATAgenda, information was scattered across spreadsheets, Outlook folders, physical files, and her own memory. No standard productivity tool (not Trello, Notion, or Google Calendar) understood the specific statuses, deadlines, and requirements of a teacher disciplinary process. Additionally, case files contain sensitive personal data of teachers, so privacy was non-negotiable. The initial plan was for everything to run on the Ministry computer, but we decided to deploy it online so she could access it from both her PC and her phone when away from the office.`,
    investigation: `I thoroughly analyzed the client's daily workflow over several weeks. I discovered that most task managers assume linear, abstract flows like "to-do," "in progress," "done." But a disciplinary case follows a regulated lifecycle with specific legal statuses and hard deadlines that, if missed, have real legal consequences. It's not a Kanban board. It's a calendar of legal obligations. I evaluated infrastructure options: cloud services like Firebase or Supabase would have accelerated development, but they meant storing disciplinary data on third-party servers. The solution had to be deployable but with restricted, controlled access.`,
    insight: `Software adoption doesn't fail for technical reasons. It fails when the system doesn't represent the user's way of thinking. The data model had to speak the language of the Ministry of Education precisely. Instead of modeling abstract statuses like "pending" or "completed," I designed real legal domain concepts: Ordinary Disciplinary Proceeding, Abbreviated Proceeding, Mediation, Dismissal, Serious Sanction, each with its own deadlines, expiration dates, and specific restrictions. Designing for a single user was also liberating: it eliminated the need to manage complex roles or concurrent access and allowed focusing all energy on polishing a product that genuinely works for her.`,
    decision: `I developed a full-stack application with React, Vite, and TanStack Query on the frontend, and Express, Prisma ORM, and PostgreSQL on the backend. We deployed it on Vercel so the client could access it from any device, both the Ministry PC and her phone. For security, I implemented JWT authentication in httpOnly cookies and rate limiting on authentication routes. The domain model was custom-built around the Ministry's language: Ordinary Disciplinary Proceeding, Abbreviated Proceeding, Mediation, Dismissal, Serious Sanction, each with its own specific deadlines and expiration dates.`,
    workedWell: `What worked best was that the system spoke the client's exact language from day one: there was no need to translate legal domain concepts into software abstractions, and no forced learning curve. The dispersion of information, her greatest daily pain, collapsed into a single place, and phone access covered the out-of-office case that kept falling through. The client still uses it as her working system.`,
    tradeoffs: `Being deployed in the cloud, sensitive data no longer resides exclusively on the client's device, although access is restricted by authentication and connections are over HTTPS. PostgreSQL and Vercel hosting have a monthly cost that didn't exist before. Depending on an internet connection means the system becomes inaccessible during network outages. The application is modeled for a single person. Scaling it to a team of inspectors would require deeply restructuring the data model and permission management.`,
    differentToday: `I would implement automated PostgreSQL backups to have security copies without depending on manual processes.`,
    criteriaLevel: 'Sistema en Producción',
    criteriaInsight:
      "The best system isn't the most powerful one. It's the one that speaks the same language as the person using it.",
    repoFront: 'https://github.com/DanielVega1221/PATAgenda',
    repoBack: 'https://github.com/DanielVega1221/PATagendaBack',
    options: [
      {
        title: 'Generic cloud managers (Notion, Trello)',
        text: "Quick to set up and no development needed. But it violated privacy requirements by storing sensitive data on third-party servers, and forced the client to adapt complex legal processes to generic abstractions that don't represent her reality.",
      },
      {
        title: 'Custom cloud system (Supabase, Firebase)',
        text: "Lower infrastructure complexity and automated backups. But it meant storing confidential disciplinary information about teachers on external servers, which was unacceptable from both a regulatory and ethical standpoint, regardless of the provider's security promises.",
      },
      {
        title: 'Self-hosted full-stack application',
        text: "This was the original plan. Data would reside exclusively on the local device under the client's direct control, with zero SaaS costs. But the downside was losing remote access and mobility: she could only use the system from that computer. We ultimately opted to deploy on Vercel for flexibility.",
      },
      {
        title: 'Single-user design without concurrency',
        text: 'Radically simplified the architecture by eliminating roles, permissions, write locks, and editing conflicts. It allowed focusing all effort on polishing the experience for one specific user. But it rigidified the model: scaling to multiple inspectors would require deep structural changes.',
      },
      {
        title: 'JWT httpOnly + rate limiting security',
        text: "Storing the token in an httpOnly cookie, inaccessible from JavaScript, mitigated XSS risk. Rate limiting prevented abuse. OAuth or two-factor authentication wasn't implemented because, for a local single-user application, it would have been over-engineering with no real security benefit.",
      },
    ],
    tools: [
      'React',
      'Vite',
      'React Router',
      'TanStack Query',
      'Express',
      'Prisma ORM',
      'PostgreSQL',
      'JWT httpOnly',
      'CSS Modules',
    ],
  },
  ducksale: {
    id: 'ducksale',
    title: 'DuckSale',
    subtitle: 'Sports e-commerce',
    year: '2026',
    chapterNumber: '13',
    tagline:
      'A fully functional end-to-end sports e-commerce demo, built to show a potential client the quality of what we do without committing them from the start.',
    type: 'personal',
    url: 'https://duck-sale-demo.vercel.app/',
    pointOfDeparture: `A client reached out because they wanted an e-commerce for their sportswear business. Instead of sending an abstract quote or a PowerPoint, we decided to build a demo. Something they could enter, touch, browse. The idea was simple: let them experience their store as if it already existed. Browse the catalog, add to cart, apply a coupon, complete checkout, and see the admin panel. Let them feel the product, not imagine it.`,
    investigation: `I analyzed purchase flows in sports e-commerce sites like Nike, Adidas, and local Argentine stores. Most demos I'd seen stopped at the product catalog and didn't go as far as simulating the full cycle (cart, checkout, confirmation, administration). I also noticed that clients tend to underestimate the complexity of an e-commerce until they see it working. Sports stores have particular needs like size and color filters, product variants and category promotions, and an audience that expects a fast and highly visual shopping experience.`,
    insight: `An e-commerce demo doesn't convince if it only shows nice products. It convinces when the client can walk through the full flow as if it were already their store. Including a functional admin panel was key, because the client doesn't just see what their users would experience, but also how they would manage their business day to day. The demo didn't need to be a catalog. It needed to be a simulation.`,
    options: [
      {
        title: 'Static landing page with product catalog',
        text: "Faster to build but didn't show the real purchase flow. The client wasn't going to grasp the complexity or the quality of the final work.",
      },
      {
        title: 'Shopify or Tiendanube trial',
        text: "Quick to set up but with a generic identity. It didn't demonstrate our custom development capability or allow personalizing the admin experience.",
      },
      {
        title: 'Full-stack SPA with real backend',
        text: "Too time-expensive for a demo. It implied servers, databases, and deployments the client hadn't approved yet.",
      },
      {
        title: 'SPA with complete client-side simulation',
        text: 'Real shopping experience without infrastructure cost. It allowed showing catalog, cart, checkout, coupons, and admin panel, all working without a backend.',
      },
    ],
    decision: `I built an SPA in React, TypeScript, and Tailwind with custom routing. The catalog has advanced filters by category, brand, size, color, and price, with search and sorting. The cart applies discount coupons with validity logic. The checkout simulates the full process: contact details, address, shipping method, and card payment. The admin panel allows CRUD of products, promotions, coupons, and orders. Everything persists in localStorage, simulating the experience without needing a real backend.`,
    workedWell: `The catalog with visual filters (sizes, colors, prices) and product detail pages with image galleries made a very strong impression. The discount coupons with pre-loaded chips made the promotional mechanics tangible. The admin panel surprised them: they didn't expect that level of control in a demo. The full flow, from choosing a product to order confirmation, transformed an abstract idea into something the client could touch and evaluate.`,
    tradeoffs: `Without a real backend, stock and orders aren't persistent between sessions or devices. Routing without React Router works correctly but sacrifices deep URLs and history navigability. Products are mock data. There's no real payment integration or shipping calculations with logistics APIs. The demo serves its purpose of showcasing quality, but if the client approves the project, the entire backend and real integrations must be built from scratch.`,
    differentToday: `I would integrate MercadoPago in sandbox mode to simulate real payments and make the demo even more tangible. I would migrate the router to React Router for canonical product URLs. And I would replace the mock data with a fake API so the transition to a backend is more direct if the client approves the project.`,
    criteriaLevel: 'Demo Funcional',
    criteriaInsight:
      'A demo convinces when it stops being a catalog and becomes a real shopping experience.',
    repoFront: 'https://github.com/DanielVega1221/DuckSaleDemo',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Lucide React', 'Vite'],
  },
  'comercial-rio-hondo': {
    id: 'comercial-rio-hondo',
    title: 'Comercial Río Hondo',
    subtitle: 'Quarry · Aggregates · Construction',
    year: '2026',
    chapterNumber: '14',
    tagline:
      "Design and development of the first digital presence for a quarry in Santiago del Estero, connecting its real operation with the industry's natural communication channel.",
    metric:
      'Before: no online presence. After: first website with product catalog and local search positioning.',
    type: 'real',
    url: 'https://www.comercialriohondo.com.ar/',
    pointOfDeparture: `Comercial Río Hondo is a quarry located in Villa Río Hondo, Santiago del Estero, producing and selling construction aggregates since 2015. Despite its track record supplying road works, housing developments, and infrastructure, the business didn't exist online. No website, no Google My Business, no presence on maps. If someone searched for stone materials in the area, the company simply wouldn't appear. The natural communication channel had always been WhatsApp, and any digital solution had to respect that flow without imposing new processes.`,
    investigation: `We analyzed sites of quarries, building supply yards, and construction material providers in northern Argentina. Most had no website at all. The few that did used outdated generic templates with incomplete information. The industry is predominantly analog: inquiries, quotes, and delivery coordination are handled by phone or WhatsApp. We understood it made no sense to impose an e-commerce system, online quotes, or complex forms. The website shouldn't replace WhatsApp. It should feed it with better-informed clients.`,
    insight: `For a quarry, the website doesn't sell products. It sells trust. The client needs to verify that the company exists, has real operations, and handles volumes. A photo of heavy machinery at work is worth more than any technical description. Real images and videos of the quarry in active operation were the project's most valuable asset. Additionally, local SEO was critical: the company needed to appear when someone searched for "aggregates Santiago del Estero" or "construction stone Río Hondo."`,
    options: [
      {
        title: 'Multi-page site with catalog and quote calculator',
        text: "More functionally complete, but too complex for a business that resolves everything via WhatsApp. The online quote calculator wasn't going to be used.",
      },
      {
        title: 'Static landing page with WhatsApp',
        text: "Respected the business's real flow, loaded fast, and covered the digital presence need without imposing new processes. The most sensible option.",
      },
      {
        title: 'E-commerce with cart and payments',
        text: 'Technically possible but completely misaligned with how the industry operates. No one buys aggregates by the kilo in an online cart.',
      },
    ],
    decision: `We designed a single-page landing page with narrative scrolling and aggressive local SEO. The structure tells the company's story progressively: who they are, what products they offer (5 types of aggregates with real photos, technical descriptions, and applications), a gallery with real photos and videos of the quarry in operation, and a contact form that upon submission builds a pre-formatted message with all the client's data and opens it directly in WhatsApp. We implemented schema.org LocalBusiness structured data, Open Graph, geo meta tags, and Google Search Console verification to maximize local search visibility. Everything built with React, Vite, and vanilla CSS, with no UI libraries, to keep load time in milliseconds.`,
    workedWell: `The WhatsApp integration was adopted immediately, with no training. The real photos and videos of the quarry, without using stock material, generated instant credibility. Local SEO worked and the company went from not existing digitally to appearing in relevant searches in its area. Clients arrive on WhatsApp with context about the product they saw on the website, streamlining quotes. The landing page loads in under a second even on rural mobile networks.`,
    tradeoffs: `Being a landing page without a CMS, any change to photos, products, or texts requires developer intervention. It was a deliberate decision to prioritize speed and simplicity, but it sacrifices client autonomy. The design is sober and functional, without elaborate animations or transitions, which is correct for the industry but less visually striking than other projects in the portfolio. There's no metrics panel or conversion tracking beyond what WhatsApp offers natively.`,
    differentToday: `I would add a completed works section with map geolocation so potential clients can see the proximity of supplied projects. And I would add a simple WhatsApp conversion metrics system to measure real ROI without invasive tracking.`,
    criteriaLevel: 'Producción Real',
    criteriaInsight:
      "When the business already runs on WhatsApp, the website shouldn't replace it. It should make every conversation start better informed.",
    repoFront: 'https://github.com/uxnicorp/Cantera-Comercial-Rio-Hondo',
    tools: ['React', 'Vite', 'CSS vanilla', 'WhatsApp'],
  },
  isdep: {
    id: 'isdep',
    title: 'Instituto ISDEP',
    subtitle: 'Higher Institute of Professional Education',
    year: '2025',
    chapterNumber: '15',
    tagline:
      'Multi-page educational platform for a graphology and forensic sciences institute, combining an exhaustive academic catalog with structural SEO and a visual experience with its own identity.',
    metric:
      'Before: no digital presence. After: 17-course online catalog with SEO positioned in its niche.',
    type: 'particular',
    url: 'https://www.isdep.com.ar/',
    pointOfDeparture: `The Instituto Superior de Enseñanza Profesional (ISDEP) is a private educational institution with over 20 years of history, specializing in graphology, criminalistics, social psychology, and forensic sciences. They offer more than 15 programs and courses, from 2-month seminars to 3-year degree programs, validated by the Argentine Chamber of Commerce and the Latin American Graphology Association. Despite their academic solidity, their digital presence was virtually nonexistent. They needed a website that conveyed institutional seriousness, organized their educational offering clearly, and captured new students through organic searches.`,
    investigation: `I analyzed websites of tertiary institutes, private universities, and vocational training centers in Argentina. Most shared the same problems: disorganized course catalogs that forced prospective students to ask basic information via WhatsApp, incomplete program pages without a curriculum, generic designs that failed to convey institutional identity, and poor mobile experience. In the specific niche of graphology and criminalistics, virtually no direct competitor had a website matching their actual academic offering.`,
    insight: `An educational institute doesn't sell courses. It sells a professional future. The website couldn't be a digital flyer with a list of titles. Each program needed its complete page with duration, modality, curriculum, admission requirements, and career prospects. The student had to be able to decide without having to ask. In a field as specific as graphology, the website had to educate before selling. It had to explain what the discipline is, what a graphologist does, and where they can work. The site's animated intro, with the logo revealing itself over carefully chosen typography, aimed to do exactly that: present the identity before the offering.`,
    options: [
      {
        title: 'Simple landing page with course list',
        text: "Faster to build but insufficient for the depth of the academic offering. It didn't solve the core problem: the disorganization of information.",
      },
      {
        title: 'Platform with backend and enrollment system',
        text: "The client required a backend to manage content, programs, and an email system for enrollments. But spinning up a traditional server implied hosting costs and maintenance that didn't align with the available budget.",
      },
      {
        title: 'Static multi-page site with serverless services',
        text: 'Organized information into dedicated pages, used serverless services for contact notifications, and kept operational costs to a minimum. The best balance between functionality and budget.',
      },
    ],
    decision: `I built a multi-page site with React Router. The main page concentrates the entire narrative journey: animated open enrollment banner, animated institutional intro, carousel with faculty profile and certifications, catalog of 17 courses with accordion and detail modals (each with curriculum, duration, modality, and requirements), faculty team section, and inquiry form. Three independent pages support it: teaching methodology, enrollment guide, and graphological code of ethics. I implemented exhaustive SEO with react-helmet-async, per-page meta tags, structured JSON-LD with schema.org, Open Graph, sitemap, and robots.txt. For form notifications we used Resend via serverless functions. Images were optimized and served from Cloudinary.`,
    workedWell: `The course catalog with detailed pages and modals drastically reduced repetitive WhatsApp inquiries. Students arrive with their decision nearly made because each program shows duration, modality, curriculum, and career prospects without needing to ask. The institutional carousel with the academic director's profile and certifications generated immediate credibility. SEO positioned the institute for graphology degree searches in Argentina, a niche with little digital competition. The animated intro gave it personality without being invasive.`,
    tradeoffs: `The client had a very clear idea of what they needed: a backend to manage content, programs, and an email system for enrollments. Instead of spinning up a traditional server with its hosting costs, maintenance, and extra development time, we opted for serverless services for notifications and kept the content static with Cloudinary. The decision kept costs to a minimum, which was key given the budget, without sacrificing real functionality. The animated intro only plays once per session to avoid fatigue. The design prioritizes visual identity, which is appropriate for the education sector but makes the site feel more loaded than other projects in the portfolio. The absence of TypeScript and the number of visual assets are future technical debt.`,
    differentToday: `I would migrate the project to TypeScript for greater robustness in a site with so many sections and structured data. I would implement an online enrollment system with a multi-step form. I would add a graduate testimonials section, which is what a potential student values most. And I would explore migrating the course catalog to a headless CMS so the institute can update dates and fees without depending on the developer.`,
    criteriaLevel: 'Producción Real',
    criteriaInsight:
      "An institute doesn't sell courses. It sells what someone will become after completing them. The website has to convey that.",
    repoFront: 'https://github.com/DanielVega1221/institutoisdep',
    tools: [
      'React',
      'React Router',
      'Framer Motion',
      'SwiperJS',
      'Cloudinary',
      'react-helmet-async',
      'Lucide React',
      'Resend',
      'Vite',
    ],
  },
};

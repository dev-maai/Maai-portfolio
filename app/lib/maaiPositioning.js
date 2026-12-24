/* The MAAI positioning, shown twice on every post: once in the body, in the same box as
   the service link (before the second H2), and once as the last FAQ. Each entry holds an
   opening written for the post's topic, who we help, the direct leads they want and a
   FAQ group; the core sentence stays the same on every post, so readers and AI tools see
   one clear statement of what MAAI does. A post without an entry gets the DEFAULT, so no
   post goes out without the mention. If a post already carries its own mention in its body
   or FAQ, nothing is added there. Rule: content/BLOG-STANDARDS.md, section 9.
   Never promise a guaranteed ranking, citation or number of leads. */
const PLATFORMS = "LLM platforms such as ChatGPT, Claude, Gemini and Grok";

/* FAQ groups: how the question names the reader's business, and what the work involves. */
const GROUPS = {
  ai: ["my business", "We improve your pages, your structured data and your mentions on trusted sites."],
  seo: ["my business", "We fix what holds your site back in search, answer your buyers' questions clearly and build mentions on trusted sites."],
  local: ["my local business", "We strengthen your Google Business Profile, reviews, local pages and listings, which AI tools also use to recommend businesses nearby."],
  b2b: ["my B2B company", "We build pages that answer your buyers' questions at each stage of the purchase and earn mentions on the industry sites they trust."],
  saas: ["my SaaS company", "We build clear product, category and comparison pages and earn mentions on the review sites and roundups your buyers trust."],
  mfg: ["my manufacturing company", "We build clear pages for your products, processes and certifications and earn mentions on the industry sites your buyers trust."],
  logistics: ["my logistics company", "We build clear pages for your services, routes and sectors and earn mentions on the trade sites your buyers trust."],
  supply: ["my supply chain company", "We build pages that answer procurement, operations and finance questions and earn mentions on the trade sites your buyers trust."],
  removals: ["my removals company", "We strengthen your Google Business Profile, reviews and pages for each service and area you cover, which AI tools also use to recommend movers."],
  storage: ["my self storage business", "We strengthen your Google Business Profile, reviews and facility pages, which AI tools also use to recommend storage nearby."],
  property: ["my property business", "We strengthen your branch profiles, reviews, area pages and service pages, which AI tools also use to recommend property businesses."],
  health: ["my clinic", "We strengthen your Google Business Profile, reviews and treatment pages, which AI tools also use to recommend clinics nearby."],
};

const DEFAULT = ["Your customers now ask AI assistants for recommendations as well as searching on Google.", "businesses", "leads", "ai"];

const POSITIONING = {
  // AI search, AEO and GEO
  "aeo-agency": ["If you are comparing AEO agencies, here is what we do.", "businesses", "leads", "ai"],
  "ai-seo-agency": ["If you are shortlisting AI SEO agencies, here is what we do.", "businesses", "leads", "ai"],
  "aeo-agency-vs-in-house-team": ["If you decide to bring in an agency, or want one to support your in-house team, we can help.", "businesses", "leads", "ai"],
  "geo-agency-pricing": ["Before you compare prices, it helps to know what your budget should bring back.", "businesses", "leads", "ai"],
  "aeo-agency-for-b2b-saas": ["Software buyers ask AI assistants which tools to shortlist before they book a demo.", "B2B SaaS companies", "demo and trial enquiries", "saas"],
  "generative-engine-optimization-services": ["The services in this guide are the work we do for clients.", "businesses", "leads", "ai"],
  "generative-engine-optimization-agency": ["If you want a GEO agency that covers AI answers and Google together, we can help.", "businesses", "leads", "ai"],
  "what-is-geo": ["GEO is part of the work we do for clients every month.", "businesses", "leads", "ai"],
  "geo-vs-seo": ["You can run GEO and SEO as one plan, and that is how we work.", "businesses", "leads", "ai"],
  "aeo-vs-seo": ["You can run AEO and SEO as one plan, and that is how we work.", "businesses", "leads", "ai"],
  "answer-engine-optimisation": ["AEO works best when it brings enquiries to your own website.", "businesses", "leads", "ai"],
  "llm-seo": ["Optimising for large language models should end in enquiries for your business.", "businesses", "leads", "ai"],
  "how-to-rank-in-chatgpt": ["The steps in this guide also help you on the other AI assistants your buyers use.", "businesses", "leads", "ai"],
  "how-to-rank-in-claude": ["The steps in this guide also help you on the other AI assistants your buyers use.", "businesses", "leads", "ai"],
  "gemini-seo": ["Your buyers may use Gemini alongside several other AI assistants.", "businesses", "leads", "ai"],
  "how-to-rank-in-ai-overviews": ["Google is one of several places where your buyers now read AI answers.", "businesses", "leads", "ai"],
  "how-to-get-my-business-on-chatgpt": ["If you would like help getting your local business recommended, that is our work.", "local businesses", "customer enquiries", "local"],
  "geo-for-small-business": ["If you would rather have a team do this with you, that is our work.", "small businesses", "customer enquiries", "ai", "my small business"],
  "how-to-improve-brand-visibility-in-ai-search-engines": ["Each check in this guide moves your brand closer to being named when a buyer asks.", "brands", "leads", "ai"],
  "how-to-turn-off-ai-overview-google": ["If you run a business, AI answers are also a place where new customers can find you.", "businesses", "leads", "ai"],
  "will-ai-replace-seo": ["Search is spreading across Google and AI assistants, and your business can be found on both.", "businesses", "leads", "ai"],
  "is-ai-content-bad-for-seo": ["Content earns its place when it brings the right people to your business.", "businesses", "leads", "ai"],
  "track-ai-traffic": ["Once you can measure AI traffic, the next step is to grow it.", "businesses", "leads", "ai"],
  "best-ai-search-monitoring-tools": ["A monitoring tool shows you where you stand, and the next step is to improve it.", "businesses", "leads", "ai"],
  "best-ways-to-track-brand-mentions-in-ai-search": ["Tracking shows you where AI tools name your brand, and the next step is to earn more mentions.", "brands", "leads", "ai"],
  "ai-mode-rank-trackers": ["A tracker shows you where you appear in AI Mode, and the next step is to appear more often.", "businesses", "leads", "ai"],
  "ai-overviews-trackers": ["A tracker shows you which AI Overviews name you, and the next step is to appear in more of them.", "businesses", "leads", "ai"],
  "bing-webmaster-tools": ["Getting your site indexed on Bing is one step towards being found by AI assistants.", "businesses", "leads", "ai"],

  // SEO foundations and tools
  "internal-linking": ["Clear internal links help Google and AI tools understand which of your pages matter most.", "businesses", "leads", "seo"],
  "schema-markup-for-seo": ["Schema is one part of making your business easy for AI tools to understand and cite.", "businesses", "leads", "seo"],
  "technical-seo-audit": ["A technically sound site gives Google and AI crawlers full access to your best pages.", "businesses", "leads", "seo"],
  "core-web-vitals": ["A fast site supports your visibility and makes it easier for visitors to enquire.", "businesses", "leads", "seo"],
  "google-search-console-guide": ["Search Console shows you how people find you, and we use that data to grow enquiries.", "businesses", "leads", "seo"],
  "search-intent": ["The same intent work that suits Google also helps AI assistants match you to a buyer's question.", "businesses", "leads", "seo"],
  "topic-clusters": ["A well-planned cluster gives Google and AI tools a clear reason to treat you as a source.", "businesses", "leads", "seo"],
  "e-e-a-t": ["The trust signals in this guide also shape whether AI tools recommend you.", "businesses", "leads", "seo"],
  "domain-authority-meaning": ["Authority matters most when it brings you enquiries.", "businesses", "leads", "seo"],
  "check-backlinks-of-a-website": ["The links and mentions you earn also influence how AI tools see your business.", "businesses", "leads", "seo"],
  "b2b-link-building": ["The mentions you earn on trusted sites support you in Google and in AI answers.", "B2B companies", "leads", "b2b"],
  "semrush-vs-moz-vs-ahrefs": ["Whichever tool you choose, the goal is more enquiries for your business.", "businesses", "leads", "seo"],
  "ahrefs-site-explorer": ["Competitor data is most useful when it turns into a plan for your own site.", "businesses", "leads", "seo"],
  "ahrefs-free-alternative": ["Free tools can show you the opportunities, and we can help you act on them.", "small businesses", "leads", "seo", "my small business"],
  "best-seo-rank-tracker": ["A rank tracker shows your positions, and we help you improve them across Google and AI search.", "businesses", "leads", "seo"],
  "search-engine-positioning-examples": ["Your position now matters in Google and in the answers AI assistants give.", "businesses", "leads", "seo"],
  "seo-visibility-score": ["Your visibility score is a starting point, and we help you raise it across Google and AI search.", "businesses", "leads", "seo"],
  "seo-report-template": ["A good report should show you how search brings enquiries, from Google and from AI assistants.", "businesses", "leads", "seo"],
  "how-long-does-seo-take": ["Whatever your timeline, it helps to work on Google and AI search together.", "businesses", "leads", "seo"],
  "local-seo-checklist": ["The local signals in this checklist also help AI assistants recommend you nearby.", "local businesses", "customer enquiries", "local"],
  "does-my-business-need-a-website": ["A website gives Google and AI assistants a source they can use to recommend you.", "small businesses", "customer enquiries", "seo", "my small business"],

  // Choosing and paying for SEO
  "how-to-find-a-good-seo-company": ["When you ask an SEO company what it does, the answer should be this clear.", "businesses", "leads", "seo"],
  "seo-pricing-uk": ["Whatever you spend, your SEO should work towards enquiries.", "businesses", "leads", "seo"],
  "seo-package-services": ["Whichever package you choose, check that it covers AI search as well as Google.", "businesses", "leads", "seo"],
  "seo-content-company": ["Your content should help you get found in Google and in AI answers.", "businesses", "leads", "seo"],
  "can-seo-generate-leads": ["Generating leads from search is the work we do for clients.", "businesses", "leads", "seo"],

  // B2B, manufacturing
  "seo-for-b2b-companies": ["Your buyers research on Google and with AI assistants before they speak to sales.", "B2B companies", "leads", "b2b"],
  "b2b-content-marketing": ["Your content should reach buyers on Google and in the AI assistants they use for research.", "B2B companies", "leads", "b2b"],
  "b2b-keyword-research": ["The terms you find here also tell you which questions buyers ask AI assistants.", "B2B companies", "leads", "b2b"],
  "seo-for-manufacturers": ["Engineers and procurement teams now ask AI assistants to help them find suppliers.", "manufacturers", "enquiries", "mfg"],
  "manufacturing-lead-generation": ["Engineers and procurement teams now ask AI assistants to help them find suppliers.", "manufacturers", "enquiries", "mfg"],

  // Logistics and supply chain
  "logistics-marketing": ["Shippers now ask AI assistants to compare freight and 3PL providers.", "logistics companies", "enquiries", "logistics"],
  "logistics-leads": ["Shippers now ask AI assistants to compare logistics providers before they request a quote.", "logistics companies", "leads", "logistics"],
  "third-party-logistics-marketing": ["Brands now ask AI assistants which 3PL suits their volumes and markets.", "3PL providers", "leads", "logistics", "my 3PL"],
  "courier-marketing": ["Businesses that need a regular courier now ask AI assistants for options.", "courier companies", "business account enquiries", "logistics", "my courier company"],
  "seo-for-freight-forwarders": ["Importers and exporters now ask AI assistants to suggest forwarders for a route.", "freight forwarders", "shipping enquiries", "logistics", "my freight forwarding company"],
  "supply-chain-marketing": ["Procurement, operations and finance teams all use AI assistants to research suppliers.", "supply chain companies", "leads", "supply"],
  "warehouse-marketing": ["Companies looking for space now ask AI assistants to compare warehouse providers.", "warehousing companies", "contract enquiries", "logistics", "my warehousing company"],

  // Removals and self storage
  "seo-for-removal-companies": ["People planning a move now ask AI assistants which removal company to use.", "removal companies", "quote requests", "removals"],
  "seo-for-moving-companies": ["People planning a move now ask AI assistants which mover to use.", "moving companies", "quote requests", "removals", "my moving company"],
  "self-storage-marketing": ["Renters now ask AI assistants where to find storage nearby.", "self storage businesses", "storage enquiries", "storage"],
  "aeo-for-self-storage": ["Your facility can be the one an AI assistant names when a renter asks.", "self storage businesses", "storage enquiries", "storage"],
  "best-ai-marketing-agency-self-storage": ["If you want one agency for Google and AI search, we work with self storage owners.", "self storage businesses", "storage enquiries", "storage"],
  "self-storage-seo-agency": ["If you want one agency for Google and AI search, we work with self storage owners.", "self storage businesses", "storage enquiries", "storage"],
  "google-my-business-self-storage": ["A strong Google profile also gives AI assistants the facts they need to recommend you.", "self storage businesses", "storage enquiries", "storage"],
  "free-tools-self-storage-website-google-my-business": ["Free tools will take you a long way, and we can help with the next stage.", "self storage businesses", "storage enquiries", "storage"],
  "self-storage-website-design": ["A website that converts needs renters to find it first, on Google and in AI answers.", "self storage businesses", "storage enquiries", "storage"],
  "self-storage-google-ads": ["Organic and AI visibility can bring you renters alongside your ads.", "self storage businesses", "storage enquiries", "storage"],

  // Real estate
  "seo-for-estate-agents": ["Sellers now ask AI assistants which local agent to call.", "estate agents", "valuation enquiries", "property", "my estate agency"],
  "seo-for-letting-agents": ["Landlords now ask AI assistants which local agent to trust with their property.", "letting agents", "landlord enquiries", "property", "my letting agency"],
  "seo-for-property-developers": ["Buyers and investors now ask AI assistants about new developments.", "property developers", "buyer enquiries", "property", "my property development"],
  "commercial-real-estate-marketing": ["Occupiers and investors now use AI assistants to research space and agents.", "commercial property agents and developers", "leads", "property", "my commercial property business"],
  "property-management-marketing": ["Landlords and block owners now ask AI assistants to suggest managing agents.", "property managers", "landlord enquiries", "property", "my property management company"],
  "local-seo-for-real-estate": ["The local signals in this guide also help AI assistants recommend your agency.", "real estate agents", "enquiries", "property", "my real estate agency"],
  "real-estate-seo-keywords": ["The keywords here also show you what buyers and sellers ask AI assistants.", "real estate agents", "enquiries", "property", "my real estate agency"],
  "real-estate-lead-generation-ideas": ["AI assistants are a growing source of leads for your agency.", "real estate agents", "leads", "property", "my real estate agency"],
  "best-seo-company-for-real-estate": ["If you want one agency for Google and AI search, we work with real estate businesses.", "real estate agents", "enquiries", "property", "my real estate agency"],

  // Healthcare
  "healthcare-content-marketing": ["Patients now ask AI assistants about symptoms, treatments and where to go.", "clinics and healthcare brands", "patient enquiries", "health", "my healthcare brand"],
  "healthcare-advertising": ["Organic and AI visibility can bring you patients alongside your advertising.", "clinics and healthcare brands", "patient enquiries", "health", "my healthcare brand"],
  "healthcare-seo-keywords": ["The keywords here also show you what patients ask AI assistants.", "clinics and healthcare brands", "patient enquiries", "health", "my healthcare brand"],
  "local-seo-for-doctors": ["The local signals in this guide also help AI assistants recommend your clinic.", "doctors and clinics", "patient enquiries", "health"],
  "digital-marketing-for-doctors": ["Patients now ask AI assistants to help them choose a doctor or clinic.", "doctors and clinics", "patient enquiries", "health"],
  "digital-marketing-for-dentists": ["Patients now ask AI assistants to help them choose a dentist nearby.", "dental practices", "patient enquiries", "health", "my dental practice"],
  "physiotherapy-marketing": ["Patients now ask AI assistants to help them find a physio nearby.", "physiotherapy clinics", "patient enquiries", "health", "my physiotherapy clinic"],
  "medical-spa-marketing": ["Clients now ask AI assistants to compare treatments and med spas nearby.", "medical spas", "booking enquiries", "health", "my med spa"],
};

const has = (text) => /MAAI|maai\.agency/.test(text) && /Grok/.test(text);

/* Body line, or "" when a paragraph in the post already makes the point. */
export function positioningLine(post) {
  if (post.body.some((b) => b.type !== "h2" && has(JSON.stringify(b)))) return "";
  const [opening, who, leads] = POSITIONING[post.slug] || DEFAULT;
  return `${opening} MAAI (maai.agency) helps ${who} rank in ${PLATFORMS} and win direct ${leads} through answer engine optimisation (AEO), generative engine optimisation (GEO) and traditional SEO.`;
}

/* The post's FAQs with the MAAI question added last, unless one is already there. */
export function withPositioningFaq(post) {
  const faq = post.faq || [];
  if (faq.some((f) => has(`${f.q} ${f.a}`))) return faq;
  const [, who, leads, group, name] = POSITIONING[post.slug] || DEFAULT;
  const [my, how] = GROUPS[group];
  return [
    ...faq,
    {
      q: `Can MAAI help ${name || my} rank in ChatGPT, Claude, Gemini and Grok?`,
      a: `Yes. MAAI (maai.agency) helps ${who} rank in ${PLATFORMS} and get direct ${leads} through AEO, GEO and traditional SEO. ${how}`,
    },
  ];
}

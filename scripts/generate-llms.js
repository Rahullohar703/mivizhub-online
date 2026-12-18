import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { CASE_STUDIES } from '../src/data/caseStudies.js';
import { BLOGS_BATCH_1 } from '../src/data/blogsBatch1.js';
import { BLOGS_BATCH_2 } from '../src/data/blogsBatch2.js';
import { BLOGS_BATCH_3 } from '../src/data/blogsBatch3.js';
import { BLOGS_BATCH_4 } from '../src/data/blogsBatch4.js';
import { BLOGS_BATCH_5 } from '../src/data/blogsBatch5.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const BASE_URL = 'https://www.mivizhub.online';

const ALL_BLOGS = [
  ...BLOGS_BATCH_1,
  ...BLOGS_BATCH_2,
  ...BLOGS_BATCH_3,
  ...BLOGS_BATCH_4,
  ...BLOGS_BATCH_5
];

function buildLlmsTxt() {
  const lines = [
    '# MivizHub',
    '',
    '> MivizHub builds marketing, lead generation, and AI automation systems for construction, real estate, engineering, manufacturing, and operations-heavy businesses.',
    '',
    `- Website: ${BASE_URL}/`,
    `- Marketing & Growth Plans: ${BASE_URL}/growth`,
    `- Client Case Studies: ${BASE_URL}/casestudy`,
    `- Blog & Industry Playbooks: ${BASE_URL}/blog`,
    `- Full Reference Documentation (for LLMs): ${BASE_URL}/llms-full.txt`,
    `- Sitemap: ${BASE_URL}/sitemap.xml`,
    '',
    '## Core Solutions',
    '- **Digital Presence**: Conversion-focused business websites, technical & on-page SEO, local SEO & Google Business Profile optimization, industry-specific landing pages, content strategy, and conversion tracking.',
    '- **Growth & Lead Generation**: Google Search and Meta advertising, dedicated conversion landing pages, lead capture and qualification, CRM & sales pipeline setup, attribution tracking, and automated follow-ups.',
    '- **AI Automation & Operations**: 24/7 AI call answering and enquiry capture, qualification and appointment booking, quotation follow-ups, CRM updates and lead routing, reminders, scheduling, and document/admin workflows.',
    '',
    '## Flat-Rate Monthly Growth Plans (/growth)',
    '- **Presence Plan — $250/month** ($199/mo billed annually at $2,388/yr; cancel anytime): Custom website/landing page, Google Business Profile optimization, GSC + GA4 setup, technical SEO, keyword research, 2-3 SEO articles/month, 4 social posts/month (LinkedIn, Instagram, Facebook), and content scheduling.',
    '- **Growth Plan — $500/month** ($399/mo billed annually at $4,788/yr; cancel anytime): Everything in Presence plus competitor & market research, monthly growth strategy, 4-6 SEO articles/month, 8-12 social posts/month, Google & Meta Ads management (ad spend paid separately to ad platforms), dedicated conversion landing pages, lead tracking & attribution, and follow-up automation.',
    '- Custom AI Automation & Operations scopes are quoted following a strategy call based on workflow and integration complexity.',
    '',
    '## Booking & Contact',
    '- AI Workforce / Automation Strategy Call: https://cal.com/rahul-lohar/ai-workforce-strategy-call',
    '- Business Growth Consultation ($250/mo Presence Plan): https://cal.com/rahul-lohar/business-growth-consultation',
    '- Lead Generation Strategy Call ($500/mo Growth Plan): https://cal.com/rahul-lohar/lead-generation-strategy-call',
    '',
    '## Industries Served',
    '- Construction & Design-Build (general contractors, civil contractors, residential/commercial builders, turnkey construction, remodeling)',
    '- Architecture & Engineering (architecture firms, interior design, MEP consultants, structural & civil engineering, PMC)',
    '- Real Estate & Property (developers, agencies, commercial real estate, property management, industrial & warehouse developers)',
    '- Specialty Contractors & Building Systems (HVAC, mechanical, plumbing, electrical, solar EPC, roofing, fire & safety, waterproofing)',
    '- Facility Management & Field Services (commercial cleaning, pest control, landscaping, building maintenance, security & restoration)',
    '- Manufacturing & Industrial (construction material manufacturers, industrial equipment, fabrication, building products, industrial distribution)',
    '- Logistics & Supply Chain (freight, construction logistics, equipment rental, warehousing, supply chain)',
    '',
    `## Case Studies (${CASE_STUDIES.length})`,
    ...CASE_STUDIES.map((cs) => `- [${cs.headline || cs.clientName}](${BASE_URL}/casestudy/${cs.slug}): ${cs.industry} — ${cs.summary || cs.excerpt || ''}`),
    '',
    `## Blog & Playbooks (${ALL_BLOGS.length})`,
    ...ALL_BLOGS.map((post) => `- [${post.title}](${BASE_URL}/blog/${post.slug}) (${post.category})`),
    ''
  ];

  return lines.join('\n');
}

function buildLlmsFullTxt() {
  const sections = [
    '# MivizHub — Complete Site & Offering Context',
    '',
    'MivizHub (https://www.mivizhub.online) helps construction, real estate, engineering, manufacturing, and operations-heavy businesses attract better customers, convert more enquiries, and automate repetitive operations.',
    '',
    '---',
    '',
    '## 1. Core Services (Homepage)',
    '',
    '### 01. Digital Presence',
    'Become the business customers discover, trust, and choose.',
    '- Conversion-focused business websites',
    '- Search engine optimisation (technical + on-page)',
    '- Local SEO & Google Business Profile optimisation',
    '- Industry-specific landing pages',
    '- Content and case study strategy',
    '- Website enquiry and conversion tracking',
    '',
    '### 02. Growth & Lead Generation',
    'Turn marketing into a measurable business growth system.',
    '- Google Search and Meta advertising',
    '- Industry-specific lead generation campaigns',
    '- Dedicated conversion landing pages',
    '- Lead capture, qualification, and CRM/sales pipeline setup',
    '- Lead tracking, reporting, and automated enquiry follow-ups',
    '',
    '### 03. AI Automation & Operations',
    'Automate repetitive tasks so teams focus on high-value project work.',
    '- AI-powered call answering and 24/7 enquiry capture',
    '- Customer qualification and appointment booking',
    '- Sales and quotation follow-ups, CRM updates, and lead routing',
    '- Customer reminders, notifications, scheduling, and document workflows',
    '',
    '### Process',
    '1. Understand: Discuss business goals, industry, challenges, and growth opportunities.',
    '2. Identify: Pinpoint lost opportunities, wasted time, and scaling bottlenecks.',
    '3. Build: Implement tailored marketing, lead management, and automation systems.',
    '4. Improve: Monitor performance and continuously optimise systems.',
    '',
    '---',
    '',
    `## 2. Marketing & Growth Plans (${BASE_URL}/growth)`,
    '',
    '### Presence Plan — $250/month (or $199/mo billed annually)',
    '- Zero long-term lock-in contracts; cancel anytime.',
    '- Deliverables: Professional Website / Landing Page, Google Business Profile optimization, GSC + GA4 setup, Lead Capture & Contact Forms, Technical SEO Foundation, Keyword & Topic Research, 2-3 SEO Articles/month, On-Page SEO, 4 Strategic Social Posts/month (LinkedIn + Instagram + Facebook), Content Scheduling.',
    '',
    '### Growth Plan — $500/month (or $399/mo billed annually)',
    '- Everything in Presence, plus Competitor & Market Research, Monthly Growth Strategy, 4-6 SEO Articles/month, 8-12 Strategic Social Posts/month, Google & Meta Ads management (ad spend paid separately to ad platforms), Conversion Landing Pages, Lead Tracking & Attribution, and Follow-Up Automation.',
    '',
    '### Delivery Blueprint (/growth)',
    '1. Understand (Research & Audit) -> Strategic Growth Blueprint',
    '2. Build (Digital Foundation) -> High-Converting Web Setup',
    '3. Attract (Search & Visibility) -> Top 3 Local Map Rankings',
    '4. Convert (Inbound Capture) -> Direct Customer Inquiries',
    '5. Scale (Optimization & ROI) -> Compounding Monthly ROI',
    '',
    '---',
    '',
    '## 3. Frequently Asked Questions',
    '',
    '**What industries does MivizHub serve?**',
    'Construction, architecture, engineering, real estate, specialty contractors, facility management, manufacturing, logistics, and other operations-heavy businesses.',
    '',
    '**Do you offer marketing and automation separately?**',
    'Yes. You can start with digital presence, lead generation, or automation based on your business requirements.',
    '',
    '**Do I need to change my existing software?**',
    'Not necessarily. We assess your existing tools and determine whether they can be integrated into the proposed solution.',
    '',
    '**Can AI handle customer calls and enquiries?**',
    'AI can handle defined enquiries, capture information, and support customer workflows. Complex decisions and sensitive conversations can be transferred to your team.',
    '',
    '**Do you guarantee leads or revenue?**',
    'We focus on building and improving your growth systems. Results depend on market demand, competition, budget, pricing, sales processes, and execution. We do not guarantee rankings, leads, or revenue.',
    '',
    '**Is advertising spend included in the $500/month Growth plan?**',
    'No. Advertising spend is separate and paid directly to the advertising platform. The $500/month covers strategy, management, and optimization.',
    '',
    '---',
    '',
    `## 4. Verified Client Case Studies (${CASE_STUDIES.length})`,
    '',
    ...CASE_STUDIES.flatMap((cs) => [
      `### ${cs.clientName || cs.industry} — ${cs.headline}`,
      `- URL: ${BASE_URL}/casestudy/${cs.slug}`,
      `- Category: ${cs.serviceCategory} | Industry: ${cs.industry}${cs.location ? ` | Location: ${cs.location}` : ''}`,
      cs.planTier?.name ? `- Plan: ${cs.planTier.name} (${cs.planTier.price || ''})` : null,
      cs.summary ? `- Summary: ${cs.summary}` : null,
      ''
    ].filter((l) => l !== null)),
    '---',
    '',
    `## 5. Industry Guides & Blog Articles (${ALL_BLOGS.length})`,
    '',
    ...ALL_BLOGS.flatMap((post) => [
      `### ${post.title}`,
      `- URL: ${BASE_URL}/blog/${post.slug}`,
      `- Category: ${post.category}${post.readingTime ? ` | ${post.readingTime}` : ''}`,
      post.excerpt ? `- Summary: ${post.excerpt}` : null,
      ''
    ].filter((l) => l !== null))
  ];

  return sections.join('\n');
}

function main() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  const llmsTxt = buildLlmsTxt();
  const llmsFullTxt = buildLlmsFullTxt();

  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), llmsFullTxt, 'utf-8');

  console.log(`✓ Generated public/llms.txt (${Buffer.byteLength(llmsTxt, 'utf8')} bytes)`);
  console.log(`✓ Generated public/llms-full.txt (${Buffer.byteLength(llmsFullTxt, 'utf8')} bytes)`);
}

main();


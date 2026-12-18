import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { build as viteBuild } from 'vite';
import { CASE_STUDIES } from '../src/data/caseStudies.js';
import { BLOGS_BATCH_1 } from '../src/data/blogsBatch1.js';
import { BLOGS_BATCH_2 } from '../src/data/blogsBatch2.js';
import { BLOGS_BATCH_3 } from '../src/data/blogsBatch3.js';
import { BLOGS_BATCH_4 } from '../src/data/blogsBatch4.js';
import { BLOGS_BATCH_5 } from '../src/data/blogsBatch5.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SSR_DIR = path.resolve(ROOT_DIR, '.ssr-dist');
const BASE_URL = 'https://www.mivizhub.online';

const ALL_BLOGS = [
  ...BLOGS_BATCH_1,
  ...BLOGS_BATCH_2,
  ...BLOGS_BATCH_3,
  ...BLOGS_BATCH_4,
  ...BLOGS_BATCH_5
];

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function generateFaqSchema(faqs) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(item => ({
      '@type': 'Question',
      'name': item.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': item.a
      }
    }))
  };
}

function replaceMetaTag(html, attrName, attrValue, newTag) {
  const regex = new RegExp(`<meta\\s+${attrName}="${attrValue}"[^>]*>`, 'i');
  if (regex.test(html)) {
    return html.replace(regex, () => newTag);
  }
  return html.replace('</head>', () => `  ${newTag}\n  </head>`);
}

function createHtmlPage(template, {
  routePath,
  renderFn,
  title,
  description,
  canonicalUrl,
  jsonLd,
  keywords,
  ogType = 'website'
}) {
  let html = template;

  // 1. Canonical URL
  const canonicalTag = `<link rel="canonical" href="${canonicalUrl}" />`;
  if (/<link rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(/<link rel="canonical"[^>]*>/i, () => canonicalTag);
  } else {
    html = html.replace('</head>', () => `  ${canonicalTag}\n  </head>`);
  }

  // 2. Title
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(title)}</title>`);

  // 3. Meta Description & Keywords
  if (description) {
    html = replaceMetaTag(html, 'name', 'description', `<meta name="description" content="${escapeHtml(description)}" />`);
  }
  if (keywords) {
    const kwString = Array.isArray(keywords) ? keywords.join(', ') : keywords;
    html = replaceMetaTag(html, 'name', 'keywords', `<meta name="keywords" content="${escapeHtml(kwString)}" />`);
  }

  // 4. OpenGraph & Twitter Card Tags
  html = replaceMetaTag(html, 'property', 'og:title', `<meta property="og:title" content="${escapeHtml(title)}" />`);
  if (description) {
    html = replaceMetaTag(html, 'property', 'og:description', `<meta property="og:description" content="${escapeHtml(description)}" />`);
    html = replaceMetaTag(html, 'name', 'twitter:description', `<meta name="twitter:description" content="${escapeHtml(description)}" />`);
  }
  html = replaceMetaTag(html, 'property', 'og:url', `<meta property="og:url" content="${canonicalUrl}" />`);
  html = replaceMetaTag(html, 'property', 'og:type', `<meta property="og:type" content="${escapeHtml(ogType)}" />`);
  html = replaceMetaTag(html, 'name', 'twitter:title', `<meta name="twitter:title" content="${escapeHtml(title)}" />`);

  // 5. JSON-LD structured data
  if (jsonLd) {
    const jsonLdScripts = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
    const scriptTags = jsonLdScripts
      .filter(Boolean)
      .map(item => `  <script type="application/ld+json">${JSON.stringify(item)}</script>`)
      .join('\n');
    if (scriptTags) {
      html = html.replace('</head>', () => `${scriptTags}\n  </head>`);
    }
  }

  // 6. Full React SSR HTML inside #root (use function replacer so '$' pricing strings aren't substituted)
  const appHtml = renderFn(routePath);
  if (!appHtml || !appHtml.trim()) {
    throw new Error(`SSR render returned empty HTML for route "${routePath}"`);
  }

  const rootMarkup = `<div id="root">${appHtml}</div>`;
  const bodyNoscriptPlusRootRegex = /<noscript>\s*<main[\s\S]*?<\/main>\s*<\/noscript>\s*<div id="root">\s*<\/div>/i;
  const rootOnlyRegex = /<div id="root">\s*<\/div>/i;

  if (bodyNoscriptPlusRootRegex.test(html)) {
    html = html.replace(bodyNoscriptPlusRootRegex, () => rootMarkup);
  } else if (rootOnlyRegex.test(html)) {
    html = html.replace(rootOnlyRegex, () => rootMarkup);
  } else {
    throw new Error(`Could not locate empty <div id="root"></div> in template for route "${routePath}"`);
  }

  // Sanity guard: ensure critical document structure and Vite assets remained intact
  if (!html.includes('</head>') || !html.includes('<body') || !html.includes('type="module"')) {
    throw new Error(`Template integrity check failed after SSR injection for route "${routePath}"`);
  }

  return html;
}

function writePage(subPath, htmlContent) {
  const dirPath = path.join(DIST_DIR, subPath);
  fs.mkdirSync(dirPath, { recursive: true });
  fs.writeFileSync(path.join(dirPath, 'index.html'), htmlContent, 'utf-8');
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    console.error('dist/index.html not found! Run "vite build" first.');
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');
  console.log('⚡ Building SSR bundle via Vite & pre-rendering MivizHub routes...\n');

  try {
    await viteBuild({
      root: ROOT_DIR,
      logLevel: 'warn',
      build: {
        ssr: path.resolve(ROOT_DIR, 'src/entry-server.jsx'),
        outDir: SSR_DIR,
        emptyOutDir: true
      }
    });

    const serverEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;
    const { render } = await import(serverEntryUrl);

    let count = 0;

    // 1. Homepage: /
    const homeJsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': 'MivizHub',
        'url': BASE_URL,
        'logo': `${BASE_URL}/logo-256.png`,
        'founder': {
          '@type': 'Person',
          'name': 'Rahul Lohar'
        },
        'description': 'We help construction, real estate, engineering, manufacturing, and operations-heavy businesses attract better customers, convert more enquiries, and streamline everyday operations.'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        'name': 'MivizHub',
        'url': BASE_URL
      }
    ];

    const homeHtml = createHtmlPage(baseTemplate, {
      routePath: '/',
      renderFn: render,
      title: 'MivizHub | Growth & AI Automation for Industry',
      description: 'We help construction, real estate, engineering, manufacturing, and operations-heavy businesses attract better customers, convert more enquiries, and streamline everyday operations.',
      canonicalUrl: `${BASE_URL}/`,
      jsonLd: homeJsonLd,
      keywords: ['industry growth', 'construction marketing', 'real estate marketing', 'AI automation for operations', 'lead generation', 'enquiry conversion'],
      ogType: 'website'
    });
    fs.writeFileSync(templatePath, homeHtml, 'utf-8');
    // Keep 404.html in sync with the pre-rendered SPA shell
    fs.writeFileSync(path.join(DIST_DIR, '404.html'), homeHtml, 'utf-8');
    count++;
    console.log('✓ SSR Prerendered: / (Homepage)');

    // 2. Case Study Hub: /casestudy
    const caseStudyHubJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Client Case Studies & Verified Results | MivizHub',
      'url': `${BASE_URL}/casestudy`,
      'description': 'See real results from business owners who grew local search rankings, cut cost-per-lead, eliminated missed calls, and scaled revenue with MivizHub.'
    };
    const caseStudyHubHtml = createHtmlPage(baseTemplate, {
      routePath: '/casestudy',
      renderFn: render,
      title: 'Client Case Studies & Verified Results | MivizHub',
      description: 'See real results from business owners who grew local search rankings, cut cost-per-lead, eliminated missed calls, and scaled revenue with MivizHub.',
      canonicalUrl: `${BASE_URL}/casestudy`,
      jsonLd: caseStudyHubJsonLd,
      keywords: ['client case studies', 'marketing growth case study', 'small business AI results', 'SEO case study India', 'business growth results'],
      ogType: 'website'
    });
    writePage('casestudy', caseStudyHubHtml);
    count++;
    console.log('✓ SSR Prerendered: /casestudy');

    // 3. Blog Hub: /blog
    const blogHubJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      'name': 'MivizHub Small Business Growth & AI Staffing Blog',
      'url': `${BASE_URL}/blog`,
      'description': 'Practical, fluff-free guides on marketing, local SEO, Google Business Profile, workflow automation, and 24/7 AI employees for small businesses.'
    };
    const blogHubHtml = createHtmlPage(baseTemplate, {
      routePath: '/blog',
      renderFn: render,
      title: 'Small Business Growth & AI Automation Blog | MivizHub',
      description: 'Practical, fluff-free guides on marketing, local SEO, Google Business Profile, workflow automation, and 24/7 AI employees for small businesses.',
      canonicalUrl: `${BASE_URL}/blog`,
      jsonLd: blogHubJsonLd,
      keywords: ['business growth blog', 'local SEO guides', 'AI staffing articles', 'small business marketing'],
      ogType: 'website'
    });
    writePage('blog', blogHubHtml);
    count++;
    console.log('✓ SSR Prerendered: /blog');

    // 4. Growth Hub: /growth
    const growthJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      'name': 'Marketing & Growth Services for Small Businesses | MivizHub',
      'url': `${BASE_URL}/growth`,
      'description': 'Build your online presence, improve search visibility, create strategic content and generate more opportunities with MivizHub Marketing & Growth.',
      'provider': {
        '@type': 'Organization',
        'name': 'MivizHub',
        'url': BASE_URL
      }
    };
    const growthHtml = createHtmlPage(baseTemplate, {
      routePath: '/growth',
      renderFn: render,
      title: 'Marketing & Growth Services for Small Businesses | MivizHub',
      description: 'Build your online presence, improve search visibility, create strategic content and generate more opportunities with MivizHub Marketing & Growth.',
      canonicalUrl: `${BASE_URL}/growth`,
      jsonLd: growthJsonLd,
      keywords: ['marketing growth services', 'local SEO agency', 'Google Business Profile optimization', 'small business growth', 'flat-rate marketing'],
      ogType: 'website'
    });
    writePage('growth', growthHtml);
    count++;
    console.log('✓ SSR Prerendered: /growth');

    // 5. All 12 Individual Case Studies: /casestudy/:slug
    for (const study of CASE_STUDIES) {
      const studyCanonical = `${BASE_URL}/casestudy/${study.slug}`;
      const studyFaqSchema = generateFaqSchema(study.faq);
      const studyTitle = study.seoTitle || `${study.clientName} Case Study | MivizHub Results`;
      const studyH1 = study.headline || study.clientName;
      const studyArticleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        'headline': studyH1,
        'description': study.metaDescription || study.excerpt || study.summary,
        'url': studyCanonical,
        'author': {
          '@type': 'Person',
          'name': 'Rahul Lohar'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'MivizHub',
          'logo': {
            '@type': 'ImageObject',
            'url': `${BASE_URL}/logo-256.png`
          }
        }
      };

      const studyHtml = createHtmlPage(baseTemplate, {
        routePath: `/casestudy/${study.slug}`,
        renderFn: render,
        title: studyTitle,
        description: study.metaDescription || study.excerpt || study.summary,
        canonicalUrl: studyCanonical,
        jsonLd: [studyArticleSchema, studyFaqSchema],
        keywords: study.targetKeywords,
        ogType: 'article'
      });

      writePage(`casestudy/${study.slug}`, studyHtml);
      count++;
    }
    console.log(`✓ SSR Prerendered: ${CASE_STUDIES.length} individual Case Study pages`);

    // 6. All 62 Individual Blog Posts: /blog/:slug
    for (const post of ALL_BLOGS) {
      const postCanonical = `${BASE_URL}/blog/${post.slug}`;
      const postFaqSchema = generateFaqSchema(post.faq);
      const rawTitle = post.seoTitle || post.title;
      const postTitle = rawTitle.toLowerCase().includes('mivizhub') ? rawTitle : `${rawTitle} | MivizHub`;
      const postArticleSchema = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': post.title,
        'description': post.metaDescription || post.excerpt,
        'url': postCanonical,
        'datePublished': '2026-10-12T08:00:00+00:00',
        'dateModified': '2026-10-16T10:00:00+00:00',
        'author': {
          '@type': 'Person',
          'name': post.author?.name || 'Rahul Lohar'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'MivizHub',
          'logo': {
            '@type': 'ImageObject',
            'url': `${BASE_URL}/logo-256.png`
          }
        }
      };

      const postHtml = createHtmlPage(baseTemplate, {
        routePath: `/blog/${post.slug}`,
        renderFn: render,
        title: postTitle,
        description: post.metaDescription || post.excerpt,
        canonicalUrl: postCanonical,
        jsonLd: [postArticleSchema, postFaqSchema],
        keywords: post.targetKeywords,
        ogType: 'article'
      });

      writePage(`blog/${post.slug}`, postHtml);
      count++;
    }
    console.log(`✓ SSR Prerendered: ${ALL_BLOGS.length} individual Blog pages`);

    console.log(`\n🎉 Successfully SSR pre-rendered ${count} routes into /dist!`);
    console.log('Every single route now ships full semantic HTML inside #root plus canonical, meta, and Schema.org JSON-LD.');
  } finally {
    fs.rmSync(SSR_DIR, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('❌ Prerender failed:', err);
  process.exit(1);
});

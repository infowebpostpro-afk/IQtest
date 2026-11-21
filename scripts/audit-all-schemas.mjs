import fs from 'fs';
import path from 'path';

const EXPECTED_ROUTES = [
  '/',
  '/test',
  '/quick-iq-test',
  '/logical-reasoning-test',
  '/abstract-reasoning-test',
  '/spatial-reasoning-test',
  '/iq-score-chart',
  '/iq-percentile-calculator',
  '/average-iq-by-age',
  '/iq-practice-questions',
  '/about',
  '/contact',
  '/privacy',
  '/terms'
];

const SITE_URL = 'https://theiqtest.org';

console.log('================================================================================');
console.log('COMPREHENSIVE MULTI-PAGE SCHEMA & TECHNICAL SEO AUDITOR');
console.log('Auditing all 14 routes for Google Search Console Schema / Rich Result Compliance');
console.log('================================================================================\n');

const auditReport = [];
let totalErrors = 0;
let totalWarnings = 0;

for (const route of EXPECTED_ROUTES) {
  const routeName = route === '/' ? 'index' : route.replace(/^\//, '');
  const pageFile = route === '/' ? 'src/app/page.tsx' : `src/app/${routeName}/page.tsx`;
  const htmlFile = route === '/' ? '.next/server/app/index.html' : `.next/server/app/${routeName}.html`;

  const routeStatus = {
    route,
    pageFileExists: fs.existsSync(pageFile),
    htmlFileExists: fs.existsSync(htmlFile),
    schemasDetected: [],
    faqCount: 0,
    hasQuiz: false,
    schemaErrors: [],
    canonical: null,
    h1Count: 0,
    headingSkips: [],
  };

  // 1. Audit Built HTML (What Google actually sees)
  if (fs.existsSync(htmlFile)) {
    const html = fs.readFileSync(htmlFile, 'utf8');

    // Canonical check
    const canMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
    routeStatus.canonical = canMatch ? canMatch[1] : 'MISSING';

    const expectedCanonical = route === '/' ? `${SITE_URL}` : `${SITE_URL}${route}`;
    if (routeStatus.canonical !== expectedCanonical && routeStatus.canonical !== `${expectedCanonical}/`) {
      routeStatus.schemaErrors.push(`Canonical mismatch: "${routeStatus.canonical}" vs expected "${expectedCanonical}"`);
      totalErrors++;
    }

    // Heading audit
    const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
    routeStatus.h1Count = h1Matches.length;
    if (h1Matches.length !== 1) {
      routeStatus.schemaErrors.push(`H1 count is ${h1Matches.length} (expected strictly 1)`);
      totalErrors++;
    }

    // Heading hierarchy sequence check
    const headingMatches = [...html.matchAll(/<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi)];
    let lastLevel = 0;
    for (const match of headingMatches) {
      const level = parseInt(match[1].substring(1), 10);
      if (lastLevel > 0 && level > lastLevel + 1) {
        routeStatus.headingSkips.push(`Skipped from H${lastLevel} to H${level}`);
        totalWarnings++;
      }
      lastLevel = level;
    }

    // JSON-LD extraction from rendered HTML
    const ldJsonMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const match of ldJsonMatches) {
      try {
        const parsed = JSON.parse(match[1]);
        const items = parsed['@graph'] ? parsed['@graph'] : [parsed];

        for (const item of items) {
          routeStatus.schemasDetected.push(item['@type']);

          // Check for deprecated or error-prone Quiz schema
          if (item['@type'] === 'Quiz') {
            routeStatus.hasQuiz = true;
            routeStatus.schemaErrors.push('CRITICAL: Quiz schema detected (causes GSC Practice Problems errors)');
            totalErrors++;
          }

          // Check FAQPage schema
          if (item['@type'] === 'FAQPage') {
            const mainEntity = item.mainEntity || [];
            routeStatus.faqCount = mainEntity.length;
            for (let i = 0; i < mainEntity.length; i++) {
              const q = mainEntity[i];
              if (q['@type'] !== 'Question') {
                routeStatus.schemaErrors.push(`FAQ item ${i} has invalid @type "${q['@type']}" (expected Question)`);
                totalErrors++;
              }
              if (!q.name && !q.text) {
                routeStatus.schemaErrors.push(`FAQ item ${i} is missing "name" or "text"`);
                totalErrors++;
              }
              if (!q.acceptedAnswer) {
                routeStatus.schemaErrors.push(`FAQ item ${i} "${q.name?.substring(0, 30)}..." missing acceptedAnswer`);
                totalErrors++;
              } else {
                if (q.acceptedAnswer['@type'] !== 'Answer') {
                  routeStatus.schemaErrors.push(`FAQ item ${i} acceptedAnswer has invalid @type "${q.acceptedAnswer['@type']}"`);
                  totalErrors++;
                }
                if (!q.acceptedAnswer.text) {
                  routeStatus.schemaErrors.push(`FAQ item ${i} acceptedAnswer is missing "text"`);
                  totalErrors++;
                }
              }
            }
          }

          // Check WebApplication schema
          if (item['@type'] === 'WebApplication') {
            if (!item.name) {
              routeStatus.schemaErrors.push('WebApplication schema missing "name"');
              totalErrors++;
            }
            if (!item.applicationCategory) {
              routeStatus.schemaErrors.push('WebApplication schema missing "applicationCategory"');
              totalErrors++;
            }
          }

          // Check IDs and URLs
          const checkUrl = (val, field) => {
            if (typeof val === 'string' && val.startsWith('http')) {
              if (!val.startsWith(SITE_URL)) {
                routeStatus.schemaErrors.push(`URL in "${field}" does not use primary domain: ${val}`);
                totalErrors++;
              }
              if (val.replace(SITE_URL, '').length > 1 && val.endsWith('/')) {
                routeStatus.schemaErrors.push(`URL in "${field}" has trailing slash: ${val}`);
                totalErrors++;
              }
            }
          };

          checkUrl(item['@id'], '@id');
          checkUrl(item.url, 'url');
        }
      } catch (err) {
        routeStatus.schemaErrors.push(`Malformed JSON-LD script: ${err.message}`);
        totalErrors++;
      }
    }
  }

  auditReport.push(routeStatus);
}

// Display table
console.log('ROUTE-BY-ROUTE SCHEMA & SEO AUDIT RESULTS:\n');
const summaryTable = auditReport.map(r => ({
  Route: r.route,
  'Canonical OK': r.canonical?.startsWith(SITE_URL) && !r.canonical.slice(SITE_URL.length).endsWith('/'),
  'H1 Count': r.h1Count,
  'Heading Skips': r.headingSkips.length,
  'Quiz Detected': r.hasQuiz ? 'YES (FAIL)' : 'NO (CLEAN)',
  'FAQ Questions': r.faqCount,
  Schemas: r.schemasDetected.join(', ') || 'None',
  'Errors': r.schemaErrors.length
}));

console.table(summaryTable);

console.log('\n================================================================================');
console.log(`AUDIT COMPLETE: ${totalErrors} Critical Schema Errors, ${totalWarnings} Heading Skips detected.`);
console.log('================================================================================');

if (totalErrors > 0 || totalWarnings > 0) {
  console.log('\nDETAILS OF DETECTED ISSUES:');
  for (const r of auditReport) {
    if (r.schemaErrors.length > 0 || r.headingSkips.length > 0) {
      console.log(`\nRoute: ${r.route}`);
      r.schemaErrors.forEach(e => console.log(`  - ❌ ${e}`));
      r.headingSkips.forEach(w => console.log(`  - ⚠️  ${w}`));
    }
  }
}

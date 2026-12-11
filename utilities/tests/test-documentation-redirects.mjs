import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { runInNewContext } from 'node:vm';

const siteRoot = path.resolve(process.argv[2] ?? 'docs/public');
const learnBase = 'https://learn.microsoft.com/azure/azure-resource-manager/azure-verified-modules/';
const routes = new Map([
  ['usage', 'use-modules'],
  ['usage/quickstart', 'use-modules'],
  ['usage/concepts', 'usage-concepts'],
  ['usage/quickstart/bicep', 'deploy-bicep-modules'],
  ['usage/quickstart/terraform', 'deploy-terraform-modules'],
  ['usage/solution-development', 'plan-solution'],
  ['usage/sol-dev', 'plan-solution'],
  ['usage/solution-development/bicep', 'bicep-solution-development'],
  ['usage/solution-development/terraform', 'terraform-solution-development'],
  ['usage/ai-assisted-sol-dev', 'ai-solution-development'],
  ['usage/ai-assisted-sol-dev/sdd', 'specification-driven-development'],
  ['usage/ai-assisted-sol-dev/spec-kit', 'spec-kit'],
  ['usage/ai-assisted-sol-dev/spec-kit/avm-example', 'spec-kit-example'],
  ['contributing/ai-assisted-module-dev', 'ai-module-development'],
  ['contributing/ai-assisted-module-dev/avm-bicep-ai-assets', 'bicep-ai-assets'],
  ['contributing/ai-assisted-module-dev/avm-terraform-ai-assets', 'ai-module-development#terraform-module-authors'],
  ['experimental', 'ai-solution-development'],
  ['usage/ai-assisted-development', 'ai-solution-development'],
]);

for (const prefix of ['experimental/ai-assisted-sol-dev', 'usage/ai-assisted-development/ai-assisted-sol-dev']) {
  routes.set(prefix, 'ai-solution-development');
  routes.set(`${prefix}/sdd`, 'specification-driven-development');
  routes.set(`${prefix}/spec-kit`, 'spec-kit');
  routes.set(`${prefix}/spec-kit/avm-example`, 'spec-kit-example');
}
routes.set('experimental/ai-assisted-module-dev', 'ai-module-development');
routes.set('experimental/ai-assisted-module-dev/avm-bicep-ai-assets', 'bicep-ai-assets');
routes.set('experimental/ai-assisted-module-dev/avm-terraform-ai-assets', 'ai-module-development#terraform-module-authors');

const fragments = new Map([
  ['1-constitution', 'spec-kit-specify'],
  ['2-specify', 'spec-kit-specify'],
  ['3-clarify-optional', 'spec-kit-specify'],
  ['4-plan', 'spec-kit-plan'],
  ['5-checklist-optional', 'spec-kit-plan'],
  ['6-tasks', 'spec-kit-implement'],
  ['7-analyze-optional', 'spec-kit-implement'],
  ['8-implement', 'spec-kit-implement'],
  ['next-steps', 'spec-kit-implement'],
]);

function readPage(route) {
  return readFileSync(path.join(siteRoot, ...route.split('/'), 'index.html'), 'utf8');
}

function attribute(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return match ? (match[1] ?? match[2] ?? match[3]).replaceAll('&amp;', '&') : undefined;
}

function redirect(html, hash = '', search = '') {
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.equal(scripts.length, 1, 'A redirect must have one inline script');
  const destinations = [];
  runInNewContext(scripts[0][1], {
    URL,
    window: { location: { hash, search, replace: (url) => destinations.push(url) } },
  }, { timeout: 1000 });
  assert.equal(destinations.length, 1, 'A redirect must navigate exactly once');
  return destinations[0];
}

let fragmentChecks = 0;
for (const [route, slug] of routes) {
  const html = readPage(route);
  const expected = learnBase + slug;
  assert.equal(redirect(html), expected, route);

  const canonical = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(([tag]) => tag).find((tag) => attribute(tag, 'rel') === 'canonical');
  assert.ok(canonical, `${route}: canonical link missing`);
  assert.equal(attribute(canonical, 'href'), expected, route);
  assert.match(html, /<meta name=["']?robots["']? content=["']?noindex/i, route);

  const noScript = html.match(/<noscript>([\s\S]*?)<\/noscript>/i)?.[1];
  assert.ok(noScript, `${route}: no-JavaScript fallback missing`);
  const refresh = noScript.match(/<meta\b[^>]*>/i)?.[0];
  assert.ok(refresh, `${route}: refresh missing`);
  assert.equal(attribute(refresh, 'http-equiv'), 'refresh', route);
  assert.equal(attribute(refresh, 'content'), `0; url=${expected}`, route);
  assert.ok([...html.matchAll(/<a\b[^>]*>/gi)].some(([tag]) => attribute(tag, 'href') === expected),
    `${route}: visible fallback link missing`);

  const fallback = new URL(expected);
  if (!fallback.hash) fallback.hash = '#existing-heading';
  fallback.search = '?source=avm&mode=guide';
  assert.equal(redirect(html, '#existing-heading', fallback.search), fallback.href, route);

  // Hashes must not resolve inherited JavaScript object properties as destinations.
  const inherited = new URL(expected);
  if (!inherited.hash) inherited.hash = '#constructor';
  assert.equal(redirect(html, '#constructor'), inherited.href, route);

  if (slug === 'spec-kit-example') {
    for (const [fragment, chapter] of fragments) {
      assert.equal(redirect(html, `#${fragment}`), learnBase + chapter, `${route}#${fragment}`);
      assert.equal(redirect(html, `#${fragment}`, '?source=avm'), `${learnBase}${chapter}?source=avm`,
        `${route}#${fragment}: query preservation`);
      fragmentChecks++;
    }
  }
}

const home = readPage('');
const menu = home.match(/<aside\b[^>]*id=["']?R-sidebar["']?[^>]*>([\s\S]*?)<\/aside>/i)?.[1];
assert.ok(menu, 'Site navigation missing');
const menuLinks = [...menu.matchAll(/<a\b[^>]*>/gi)].map(([tag]) => attribute(tag, 'href')).filter(Boolean);
const menuSlugs = [
  'use-modules', 'deploy-bicep-modules', 'deploy-terraform-modules', 'plan-solution',
  'bicep-solution-development', 'terraform-solution-development', 'ai-solution-development',
  'specification-driven-development', 'spec-kit', 'spec-kit-example', 'ai-module-development', 'bicep-ai-assets',
];
for (const slug of menuSlugs) {
  assert.ok(menuLinks.includes(learnBase + slug), `Navigation must link directly to ${slug}`);
}
for (const link of menuLinks) {
  const url = new URL(link, 'https://azure.github.io/Azure-Verified-Modules/');
  if (url.origin !== 'https://azure.github.io') continue;
  const route = url.pathname.replace(/^\/Azure-Verified-Modules\/|\/$/g, '');
  assert.ok(!routes.has(route), `Navigation still links to moved page ${route}`);
}

// Retained pages can keep their existing Markdown links to the redirect routes.
const faq = readPage('resources/faq');
const contributing = readPage('contributing');
assert.ok([...faq.matchAll(/<a\b[^>]*>/gi)]
  .some(([tag]) => attribute(tag, 'href') === '/Azure-Verified-Modules/usage/quickstart/bicep/'));
assert.ok([...contributing.matchAll(/<a\b[^>]*>/gi)]
  .some(([tag]) => attribute(tag, 'href') === '/Azure-Verified-Modules/contributing/ai-assisted-module-dev/'));

const faqAlias = readPage('faq');
assert.ok(!faqAlias.includes(learnBase), 'Retained aliases must not redirect to Learn');
assert.match(faqAlias, /url=\/Azure-Verified-Modules\/resources\/faq\//);

console.log(`Passed: ${routes.size} redirect routes, ${fragmentChecks} chapter fragment mappings, query preservation, no-JavaScript fallbacks, navigation, and retained-page links.`);

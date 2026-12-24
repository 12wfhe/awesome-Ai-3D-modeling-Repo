import { readFileSync, writeFileSync } from 'node:fs';

const htmlPath = new URL('../doc/ai-3d-modeling-repos.html', import.meta.url);
const readmePath = new URL('../README.md', import.meta.url);
const html = readFileSync(htmlPath, 'utf8');
const catalog = html.match(/<script id="catalog-data" type="application\/json">([\s\S]*?)<\/script>/);

if (!catalog) {
  throw new Error('The atlas is missing its catalog-data script.');
}

const { categories, projects } = JSON.parse(catalog[1]);
const projectsByCategory = new Map(categories.map(({ id }) => [id, []]));
const seenSlugs = new Set();
const nameCounts = new Map();

if (projectsByCategory.size !== categories.length) {
  throw new Error('The catalog contains duplicate category IDs.');
}

for (const project of projects) {
  const { name, slug, category, url, desc_en, desc_zh } = project;
  if (!name?.trim() || !slug?.trim() || !desc_en?.trim() || !desc_zh?.trim()) {
    throw new Error(`Missing name, slug, or bilingual description for ${slug ?? url}.`);
  }
  if (new URL(url).protocol !== 'https:' || !projectsByCategory.has(category)) {
    throw new Error(`Invalid URL or category for ${slug}.`);
  }
  if (seenSlugs.has(slug.toLowerCase())) {
    throw new Error(`Duplicate project slug ${slug}.`);
  }
  seenSlugs.add(slug.toLowerCase());
  projectsByCategory.get(category).push(project);
  const nameKey = `${category}/${name.toLowerCase()}`;
  nameCounts.set(nameKey, (nameCounts.get(nameKey) ?? 0) + 1);
}

const escapeText = (value) => value.replace(/[\\`*_\[\]<>]/g, '\\$&');
const headingAnchor = (heading) => heading.toLowerCase().replace(/[^a-z0-9_ -]/g, '').replaceAll(' ', '-');
const order = new Intl.Collator('en', { sensitivity: 'base' });
const lines = ['## Contents', ''];

for (const { en } of categories) {
  lines.push(`- [${escapeText(en)}](#${headingAnchor(en)})`);
}

for (const { id, en, desc_en } of categories) {
  lines.push('', `## ${en}`, '', escapeText(desc_en), '');
  const entries = projectsByCategory.get(id);
  entries.sort((a, b) => order.compare(a.name, b.name) || order.compare(a.slug, b.slug));
  for (const { name, slug, url, desc_en: description } of entries) {
    const duplicateName = nameCounts.get(`${id}/${name.toLowerCase()}`) > 1;
    const label = duplicateName ? `${name} (${slug.split('/')[0]})` : name;
    lines.push(`- [${escapeText(label)}](<${url}>) - ${escapeText(description)}`);
  }
}

const readme = readFileSync(readmePath, 'utf8').replace(/\r\n/g, '\n');
const generatedBlock = /(<!-- catalog:start -->\n)[\s\S]*?(<!-- catalog:end -->)/;
if (!generatedBlock.test(readme)) {
  throw new Error('README.md is missing the catalog markers.');
}

const updated = readme.replace(generatedBlock, (_, start, end) => `${start}${lines.join('\n')}\n${end}`);

if (process.argv.includes('--check')) {
  if (updated !== readme) {
    console.error('README.md is out of sync. Run node scripts/sync-readme.mjs.');
    process.exitCode = 1;
  }
} else if (updated !== readme) {
  writeFileSync(readmePath, updated);
}

// Checks the public catalog. Exits 1 on any problem, so CI blocks a bad listing change.
import { readFileSync } from 'node:fs';

const data = JSON.parse(readFileSync('src/data/supply_chain_ai_resources.json', 'utf8'));
const FIELDS = {
  use_cases: { strings: ['function', 'use_case', 'description', 'results'], lists: ['companies_doing_it', 'tools_used', 'sources'] },
  general_tools: { strings: ['category', 'name', 'url', 'description', 'supply_chain_relevance', 'pricing_model'], lists: [] },
  platforms: { strings: ['name', 'url', 'founded', 'funding', 'description', 'function', 'ai_approach'], lists: ['key_customers'] },
  learning_resources: { strings: ['type', 'name', 'url', 'description', 'cost', 'level'], lists: [] },
};
// Unknown is allowed to be blank here. Never guess a value to fill it.
const MAY_BE_BLANK = ['funding', 'founded'];
const errors = [];
const isUrl = (u) => { try { return ['http:', 'https:'].includes(new URL(u).protocol); } catch { return false; } };
let total = 0;

for (const [section, { strings, lists }] of Object.entries(FIELDS)) {
  const seen = new Set();
  total += data[section].length;
  data[section].forEach((item, i) => {
    const name = item.name ?? item.use_case ?? `#${i}`;
    const at = `${section} / ${name}`;
    for (const f of strings) if (typeof item[f] !== 'string' || (!item[f].trim() && !MAY_BE_BLANK.includes(f))) errors.push(`${at}: ${f} is missing or empty`);
    for (const f of lists) if (!Array.isArray(item[f]) || item[f].some((x) => typeof x !== 'string' || !x.trim())) errors.push(`${at}: ${f} must be a list of text`);
    for (const f of Object.keys(item)) if (![...strings, ...lists].includes(f)) errors.push(`${at}: unknown field ${f}`);
    if (strings.includes('url') && !isUrl(item.url)) errors.push(`${at}: bad url`);
    const key = `${item.function && item.use_case ? item.function : item.type ?? ''}|${name}`.toLowerCase();
    if (seen.has(key)) errors.push(`${at}: duplicate`);
    seen.add(key);
  });
}
if (data.metadata.total_resources !== total) console.warn(`note: metadata.total_resources is ${data.metadata.total_resources}, catalog holds ${total}`);
if (errors.length) { console.error(errors.join('\n') + `\n${errors.length} problem(s)`); process.exit(1); }
console.log(`Catalog OK: ${total} entries`);

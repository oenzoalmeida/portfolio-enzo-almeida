// Ranqueamento puro da busca global (Command Palette), usado em testes unitarios e no navegador.
import { normalizeText } from './filter-engine.mjs';

export function searchEntries(entries, rawQuery, limit = 12) {
  const q = normalizeText(rawQuery);
  if (!q) {
    const featured = entries.filter((e) => e.type === 'project').slice(0, 6);
    const secs = entries.filter((e) => e.type === 'section');
    return [...featured, ...secs].slice(0, limit);
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = [];

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const title = normalizeText(entry.title);
    const subtitle = normalizeText(entry.subtitle);
    const meta = normalizeText(entry.meta);
    const keywords = normalizeText(entry.keywords);
    const haystack = `${title} ${subtitle} ${meta} ${keywords}`;

    if (!tokens.every((tok) => haystack.includes(tok))) continue;

    let score = 0;
    if (title === q) score += 100;
    else if (title.startsWith(q)) score += 70;
    else if (title.includes(q)) score += 45;

    if (entry.type === 'project') score += 12;
    else if (entry.type === 'tech') score += 8;
    else if (entry.type === 'section') score += 5;

    if (meta.includes(q)) score += 20;
    if (subtitle.includes(q)) score += 15;

    scored.push({ entry, score, index: i });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((item) => item.entry);
}

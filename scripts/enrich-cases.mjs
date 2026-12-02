// Compatibilidade mantida caso scripts externos importem block() ou applyEnrichment().
// A geracao principal dos estudos de caso ocorre diretamente em scripts/templates/case-study.mjs.
import { projects } from '../content/projects.mjs';

export function applyEnrichment() {
  return projects.length * 2;
}

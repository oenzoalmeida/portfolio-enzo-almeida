// Construcao do indice de busca global (usado no build) e reexportacao de searchEntries.
import { normalizeText } from './filter-engine.mjs';
export { searchEntries } from './search-rank.mjs';

export function buildSearchEntries({ projects, experienceSteps, skillGroups, lang }) {
  const isEn = lang === 'en';
  const homePrefix = isEn ? '/en/' : '/';
  const casePrefix = isEn ? '/en/projetos/' : '/projetos/';
  const entries = [];

  // Secoes principais
  const sections = [
    {
      id: 'sec-projetos',
      type: 'section',
      group: isEn ? 'Sections' : 'Seções',
      title: isEn ? 'Projects' : 'Projetos',
      subtitle: isEn ? 'All 15 personal and academic projects' : 'Todos os 15 projetos pessoais e acadêmicos',
      href: homePrefix + '#projetos',
      keywords: isEn ? 'projects portfolio systems' : 'projetos portfolio sistemas'
    },
    {
      id: 'sec-experiencia',
      type: 'section',
      group: isEn ? 'Sections' : 'Seções',
      title: isEn ? 'Professional experience' : 'Experiência profissional',
      subtitle: isEn ? 'Zé Registra, freelance work and UNIP' : 'Zé Registra, projetos freelancer e UNIP',
      href: homePrefix + '#experiencia',
      keywords: isEn ? 'experience career ze registra unip' : 'experiencia trajetoria ze registra unip'
    },
    {
      id: 'sec-tecnologias',
      type: 'section',
      group: isEn ? 'Sections' : 'Seções',
      title: isEn ? 'Technical skills' : 'Competências técnicas',
      subtitle: isEn
        ? 'Technologies linked to real project evidence'
        : 'Tecnologias conectadas a evidências em projetos reais',
      href: homePrefix + '#tecnologias',
      keywords: isEn ? 'skills stack technologies' : 'competencias tecnologias stack'
    },
    {
      id: 'sec-contato',
      type: 'section',
      group: isEn ? 'Sections' : 'Seções',
      title: isEn ? 'Professional contact' : 'Contato profissional',
      subtitle: isEn
        ? 'Email, LinkedIn, GitHub and PDF documents'
        : 'E-mail, LinkedIn, GitHub e documentos em PDF',
      href: homePrefix + '#contato',
      keywords: isEn ? 'contact email linkedin github resume' : 'contato email linkedin github curriculo'
    }
  ];
  entries.push(...sections);

  // Projetos e estudos de caso
  for (const project of projects) {
    const loc = project[lang];
    const allTags = Array.from(new Set([...(project.tags || []), ...(project.cardTags || [])]));
    entries.push({
      id: 'proj-' + project.id,
      type: 'project',
      group: isEn ? 'Case studies' : 'Estudos de caso',
      title: project.name,
      subtitle: loc.tagline,
      meta: allTags.slice(0, 4).join(' · '),
      href: casePrefix + project.id + '/',
      keywords: [project.id, project.category, loc.summary, loc.eyebrow, ...allTags].join(' ')
    });
  }

  // Tecnologias com contagem real de projetos
  const seenTech = new Set();
  for (const group of skillGroups) {
    for (const tech of group.items) {
      if (seenTech.has(tech)) continue;
      seenTech.add(tech);
      const count = projects.filter(
        (p) => (p.tags || []).includes(tech) || (p.cardTags || []).includes(tech)
      ).length;
      entries.push({
        id: 'tech-' + normalizeText(tech).replace(/[^a-z0-9]+/g, '-'),
        type: 'tech',
        group: isEn ? 'Technologies' : 'Tecnologias',
        title: tech,
        subtitle:
          group.title[lang] +
          (count > 0
            ? ' · ' +
              count +
              ' ' +
              (count === 1 ? (isEn ? 'project' : 'projeto') : isEn ? 'projects' : 'projetos')
            : ''),
        href: homePrefix + '?tech=' + encodeURIComponent(tech) + '#projetos',
        tech,
        keywords: tech + ' ' + group.title[lang] + ' ' + group.evidence[lang]
      });
    }
  }

  // Experiencias
  for (const step of experienceSteps) {
    entries.push({
      id: 'exp-' + step.id,
      type: 'experience',
      group: isEn ? 'Experience' : 'Experiência',
      title: step.title[lang],
      subtitle: step.period[lang],
      href: homePrefix + '#experiencia',
      keywords: step.title[lang] + ' ' + step.description[lang] + ' ' + step.period[lang]
    });
  }

  return entries;
}

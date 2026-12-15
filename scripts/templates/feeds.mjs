// Geracao automatizada de sitemap.xml, robots.txt, llms.txt, llms-full.txt e search-index.json.
import { projectGroups } from '../../content/site.mjs';
import { buildSearchEntries } from '../../assets/js/core/search-index.mjs';

export function generateSitemapXml(projects, siteConfig) {
  const base = siteConfig.baseUrl;
  const pairs = [
    { pt: '/', en: '/en/' },
    ...projects.map((p) => ({ pt: `/projetos/${p.id}/`, en: `/en/projetos/${p.id}/` }))
  ];

  const entries = [];
  for (const pair of pairs) {
    for (const locPath of [pair.pt, pair.en]) {
      entries.push(
        `  <url>\n` +
          `    <loc>${base}${locPath}</loc>\n` +
          `    <xhtml:link rel="alternate" hreflang="pt-BR" href="${base}${pair.pt}"/>\n` +
          `    <xhtml:link rel="alternate" hreflang="en" href="${base}${pair.en}"/>\n` +
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${base}${pair.pt}"/>\n` +
          `  </url>`
      );
    }
  }

  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    entries.join('\n') +
    '\n</urlset>\n'
  );
}

export function generateRobotsTxt(siteConfig) {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /style-guide/',
    `Sitemap: ${siteConfig.baseUrl}/sitemap.xml`,
    ''
  ].join('\n');
}

export function generateLlmsTxt(projects, siteConfig, experienceSteps) {
  const base = siteConfig.baseUrl;
  const lines = [
    '# Enzo Almeida',
    '',
    `> Desenvolvedor de Software Júnior na Zé Registra e estudante de Ciência da Computação (UNIP). Portfólio bilíngue (PT-BR e EN) com ${projects.length} estudos de caso de projetos autorais, de uso pessoal e familiar e da faculdade.`,
    '',
    '## Páginas principais',
    `- [Portfólio (PT-BR)](${base}/): Página inicial com os ${projects.length} projetos, trajetória profissional, competências técnicas e contato.`,
    `- [Portfolio (EN)](${base}/en/): English version with all ${projects.length} case studies, career summary, technical skills and contact.`,
    `- [Currículo profissional (PT-BR PDF)](${base}${siteConfig.resumes.pt.resume})`,
    `- [Professional Resume (EN PDF)](${base}${siteConfig.resumes.en.resume})`,
    `- [Versão completa para leitura técnica (llms-full.txt)](${base}/llms-full.txt)`,
    '',
    '## Trajetória profissional',
    ...experienceSteps.map((s) => `- ${s.title.pt} (${s.period.pt}): ${s.description.pt}`),
    '',
    `## Estudos de caso (${projects.length} projetos)`,
    ...projects.map((p) => {
      const accessNote = p.isPrivate
        ? 'projeto privado, apenas informações técnicas autorizadas'
        : 'código-fonte público';
      return `- [${p.name}](${base}/projetos/${p.id}/) ([EN](${base}/en/projetos/${p.id}/)): ${p.pt.summary} (${p.tags.join(', ')}; ${accessNote})`;
    }),
    '',
    '## Contato e perfis públicos',
    `- GitHub: ${siteConfig.author.github}`,
    `- LinkedIn: ${siteConfig.author.linkedin}`,
    `- E-mail: ${siteConfig.author.email}`,
    ''
  ];
  return lines.join('\n');
}

export function generateLlmsFullTxt(projects, siteConfig, experienceSteps, skillGroups) {
  const base = siteConfig.baseUrl;
  const lines = [
    '# Enzo Almeida | Referência pública completa do portfólio',
    '',
    'Este arquivo reúne exclusivamente informações públicas e autorizadas presentes no portfólio oficial de Enzo Almeida.',
    `Site oficial: ${base}/`,
    `Versão em inglês: ${base}/en/`,
    `GitHub: ${siteConfig.author.github}`,
    `LinkedIn: ${siteConfig.author.linkedin}`,
    `E-mail profissional: ${siteConfig.author.email}`,
    '',
    '## Perfil profissional',
    `Atua como Desenvolvedor de Software Júnior na Zé Registra e cursa Ciência da Computação na UNIP (desde 2024). Os ${projects.length} projetos listados neste portfólio são iniciativas independentes da atuação na Zé Registra.`,
    '',
    '## Experiência e formação',
    ...experienceSteps.map((s) => `- **${s.title.pt}** (${s.period.pt}): ${s.description.pt}`),
    '',
    '## Competências técnicas',
    ...skillGroups.map((g) => `- **${g.title.pt}**: ${g.items.join(', ')}. Evidências: ${g.evidence.pt}`),
    '',
    '## Estudos de caso detalhados',
    ''
  ];

  for (const p of projects) {
    const cs = p.pt.caseStudy;
    lines.push(`### ${p.name}`);
    lines.push(`- URL PT-BR: ${base}/projetos/${p.id}/`);
    lines.push(`- URL EN: ${base}/en/projetos/${p.id}/`);
    lines.push(
      `- Categoria: ${p.category} | Grupo: ${projectGroups.find(({ id }) => id === p.group)?.title.pt ?? p.group}`
    );
    lines.push(`- Tecnologias: ${p.tags.join(', ')}`);
    lines.push(
      `- Código-fonte: ${p.isPrivate ? 'Privado (sem exposição de repositório ou ambiente interno)' : p.links.repo || 'Repositório não público'}`
    );
    if (!p.isPrivate && p.links.live) {
      lines.push(`- Endereço público documentado: ${p.links.live}`);
    }
    lines.push(`- Resumo: ${p.pt.summary}`);
    lines.push(`- Contexto: ${cs.ctx}`);
    lines.push(`- Fluxo: ${cs.flow.join(' -> ')}`);
    lines.push(`- Regras de negócio: ${cs.rules.join(' ')}`);
    lines.push(`- Segurança e privacidade: ${cs.security.join(' ')}`);
    lines.push(`- Testes e evidências: ${cs.tests.join(' ')}`);
    lines.push(`- Situação atual: ${cs.status}`);
    lines.push('');
  }

  return lines.join('\n');
}

export function generateSearchIndexJson(projects, experienceSteps, skillGroups) {
  return JSON.stringify(
    {
      pt: buildSearchEntries({ projects, experienceSteps, skillGroups, lang: 'pt' }),
      en: buildSearchEntries({ projects, experienceSteps, skillGroups, lang: 'en' })
    },
    null,
    0
  );
}

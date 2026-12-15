// Validador automatizado da estrutura de dados, consistencia PT-BR/EN,
// integridade editorial e fronteiras de privacidade dos projetos.

import { projectGroups } from './site.mjs';

const VALID_GROUPS = new Set(projectGroups.map(({ id }) => id));
const VALID_CATEGORIES = new Set(['backend', 'web', 'ia']);
const VALID_LIVE_KINDS = new Set(['demo', 'login', 'presentation']);
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const FORBIDDEN_COPY_RE =
  /oportunidades profissionais|career opportunities|open to work|disponível para contratação|buscando emprego|seeking (?:a job|new opportunities)/i;
const SECRET_RE = /AKIA[0-9A-Z]{16}|BEGIN [A-Z ]*PRIVATE KEY|password\s*[:=]|senha\s*[:=]/i;

function collectStrings(value, path, out) {
  if (typeof value === 'string') {
    out.push({ path, value });
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => collectStrings(item, `${path}[${index}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      collectStrings(item, `${path}.${key}`, out);
    }
  }
}

export function validateProjectsData(projects) {
  const errors = [];
  if (!Array.isArray(projects) || projects.length === 0) {
    return ['projects deve ser um array nao vazio'];
  }

  const seenIds = new Set();

  for (const project of projects) {
    const id = project?.id || '<sem-id>';
    if (!SLUG_RE.test(String(project?.id || ''))) {
      errors.push(`${id}: id invalido (esperado slug kebab-case)`);
    }
    if (seenIds.has(project?.id)) {
      errors.push(`${id}: id duplicado`);
    }
    seenIds.add(project?.id);

    if (!project.name || typeof project.name !== 'string') {
      errors.push(`${id}: name obrigatorio`);
    }
    if (!VALID_GROUPS.has(project.group)) {
      errors.push(`${id}: group invalido (${project.group})`);
    }
    if (!VALID_CATEGORIES.has(project.category)) {
      errors.push(`${id}: category invalida (${project.category})`);
    }
    if (!HEX_COLOR_RE.test(String(project.accent || ''))) {
      errors.push(`${id}: accent deve ser hexadecimal de 6 digitos`);
    }
    if (!Array.isArray(project.cardTags) || project.cardTags.length === 0) {
      errors.push(`${id}: cardTags obrigatorio`);
    }
    if (!Array.isArray(project.tags) || project.tags.length === 0) {
      errors.push(`${id}: tags obrigatorio`);
    }

    if (!project.links?.live && project.links?.liveKind !== undefined) {
      errors.push(`${id}: links.liveKind exige links.live`);
    }

    // Regras de privacidade
    if (project.isPrivate) {
      if (project.links?.repo) {
        errors.push(`${id}: projeto privado nao pode expor links.repo`);
      }
      if (project.links?.live) {
        errors.push(`${id}: projeto privado nao pode expor links.live`);
      }
    } else {
      if (!project.links?.repo && !project.links?.live) {
        errors.push(`${id}: projeto publico deve ter links.repo ou links.live`);
      }
      if (project.links?.repo && !project.links.repo.startsWith('https://github.com/oenzoalmeida/')) {
        errors.push(`${id}: links.repo deve apontar para https://github.com/oenzoalmeida/`);
      }
      if (project.links?.live) {
        if (!VALID_LIVE_KINDS.has(project.links.liveKind)) {
          errors.push(`${id}: links.liveKind deve ser demo, login ou presentation`);
        }
        if (!project.links.live.startsWith('https://')) {
          errors.push(`${id}: links.live deve usar HTTPS`);
        }
        if (!project.links.liveLabel?.pt || !project.links.liveLabel?.en) {
          errors.push(`${id}: links.live requer liveLabel.pt e liveLabel.en`);
        }
      }
    }

    // Paridade estrutural PT-BR e EN
    for (const lang of ['pt', 'en']) {
      const loc = project[lang];
      if (!loc) {
        errors.push(`${id}: idioma ${lang} ausente`);
        continue;
      }
      for (const field of ['coverSubtitle', 'tagline', 'summary', 'metaDesc', 'ogDesc', 'eyebrow', 'lead']) {
        if (!loc[field] || typeof loc[field] !== 'string') {
          errors.push(`${id}.${lang}.${field}: obrigatorio`);
        }
      }
      if (!Array.isArray(loc.sections) || loc.sections.length < 4) {
        errors.push(`${id}.${lang}.sections: deve ter ao menos 4 secoes`);
      }
      if (!loc.caseStudy) {
        errors.push(`${id}.${lang}.caseStudy: obrigatorio`);
        continue;
      }
      const cs = loc.caseStudy;
      if (!cs.ctx || !cs.status) {
        errors.push(`${id}.${lang}.caseStudy: ctx e status obrigatorios`);
      }
      if (!Array.isArray(cs.avail) || cs.avail.length !== 4) {
        errors.push(`${id}.${lang}.caseStudy.avail: deve conter exatamente 4 itens`);
      }
      for (const arrKey of ['flow', 'rules', 'challenges', 'security', 'tests', 'learn']) {
        if (!Array.isArray(cs[arrKey]) || cs[arrKey].length === 0) {
          errors.push(`${id}.${lang}.caseStudy.${arrKey}: deve ser array nao vazio`);
        }
      }
    }

    if (project.pt && project.en) {
      if (project.pt.sections.length !== project.en.sections.length) {
        errors.push(`${id}: divergencia de quantidade de secoes entre PT e EN`);
      }
      if ((project.pt.screenshots || []).length !== (project.en.screenshots || []).length) {
        errors.push(`${id}: divergencia de quantidade de screenshots entre PT e EN`);
      }
      if (Boolean(project.pt.status) !== Boolean(project.en.status)) {
        errors.push(`${id}: divergencia de badge status entre PT e EN`);
      }
      for (const key of ['flow', 'rules', 'challenges', 'security', 'tests', 'learn', 'avail']) {
        if (project.pt.caseStudy[key].length !== project.en.caseStudy[key].length) {
          errors.push(`${id}: divergencia PT/EN em caseStudy.${key}`);
        }
      }
      if (project.isPrivate) {
        for (const lang of ['pt', 'en']) {
          for (const block of project[lang].asideBlocks || []) {
            if (block.type === 'link' && /github\.com\/oenzoalmeida\//i.test(block.href || '')) {
              errors.push(`${id}.${lang}: aside de projeto privado nao pode conter link do GitHub`);
            }
          }
        }
      }
    }

    // Regras editoriais e de seguranca em todos os textos
    const allStrings = [];
    collectStrings(project, id, allStrings);
    for (const { path, value } of allStrings) {
      if (value.includes('\u2014')) {
        errors.push(`${path}: contem travessao (—) proibido pelas diretrizes editoriais`);
      }
      if (FORBIDDEN_COPY_RE.test(value)) {
        errors.push(`${path}: contem expressao proibida de busca de emprego`);
      }
      if (SECRET_RE.test(value)) {
        errors.push(`${path}: padrao suspeito de segredo ou credencial`);
      }
    }
  }

  return errors;
}

export function validateSiteData(siteConfig, translations, experienceSteps, skillGroups) {
  const errors = [];
  if (!siteConfig?.baseUrl?.startsWith('https://')) {
    errors.push('siteConfig.baseUrl deve usar HTTPS');
  }
  if (!siteConfig?.author?.organization || siteConfig.author.organization !== 'Zé Registra') {
    errors.push('siteConfig.author.organization deve preservar Zé Registra');
  }
  if (!translations?.pt || !translations?.en) {
    errors.push('translations deve conter pt e en');
  } else {
    const ptKeys = Object.keys(translations.pt).sort();
    const enKeys = Object.keys(translations.en).sort();
    if (JSON.stringify(ptKeys) !== JSON.stringify(enKeys)) {
      errors.push('translations.pt e translations.en possuem chaves divergentes');
    }
  }
  if (!Array.isArray(experienceSteps) || experienceSteps.length === 0) {
    errors.push('experienceSteps deve ser nao vazio');
  }
  if (!Array.isArray(skillGroups) || skillGroups.length === 0) {
    errors.push('skillGroups deve ser nao vazio');
  }

  const allStrings = [];
  collectStrings({ translations, experienceSteps, skillGroups }, 'site', allStrings);
  for (const { path, value } of allStrings) {
    if (value.includes('\u2014')) {
      errors.push(`${path}: contem travessao (—) proibido pelas diretrizes editoriais`);
    }
    if (FORBIDDEN_COPY_RE.test(value)) {
      errors.push(`${path}: contem expressao proibida de busca de emprego`);
    }
  }

  return errors;
}

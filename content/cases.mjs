// Visao de compatibilidade derivada de content/projects.mjs.
// Qualquer alteracao editorial dos estudos de caso deve ser feita em content/projects.mjs.
import { projects } from './projects.mjs';

export const cases = Object.fromEntries(
  projects.map((project) => [
    project.id,
    {
      ...(project.appAccess ? { appAccess: true } : {}),
      pt: project.pt.caseStudy,
      en: project.en.caseStudy
    }
  ])
);

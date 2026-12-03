// Calculo deterministico de projetos relacionados por categoria, stack e grupo.

export function getRelatedProjects(targetProject, allProjects, limit = 3) {
  if (!targetProject || !Array.isArray(allProjects)) return [];
  const targetTags = new Set(
    [...(targetProject.tags || []), ...(targetProject.cardTags || [])].map((t) => String(t).toLowerCase())
  );

  return allProjects
    .map((candidate, index) => {
      if (candidate.id === targetProject.id) return null;
      const candidateTags = new Set(
        [...(candidate.tags || []), ...(candidate.cardTags || [])].map((t) => String(t).toLowerCase())
      );
      const sharedTechs = [];
      for (const tag of candidateTags) {
        if (targetTags.has(tag)) sharedTechs.push(tag);
      }
      const sameCategory = candidate.category === targetProject.category ? 3 : 0;
      const sameGroup = candidate.group === targetProject.group ? 1 : 0;
      const score = sameCategory + sharedTechs.length * 2 + sameGroup;
      return { project: candidate, score, sharedCount: sharedTechs.length, index };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || b.sharedCount - a.sharedCount || a.index - b.index)
    .slice(0, limit)
    .map((entry) => entry.project);
}

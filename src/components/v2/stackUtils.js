// Utilidades da v2: normalizam nomes de tecnologias a partir do campo
// `stack` dos projetos originais (Home.js). Sem dados novos inventados:
// "React 19" -> "React", "Next.js 16" -> "Next.js",
// "Tailwind CSS 4" -> "Tailwind CSS", "JavaScript" -> "JavaScript puro".

const LABELS = {
  javascript: 'JavaScript puro',
  'firebase / firestore': 'Firebase',
  firebase: 'Firebase',
  'apis rest': 'APIs REST',
  'pokéapi rest': 'APIs REST',
  'pokeapi rest': 'APIs REST',
  'fetch api': 'APIs REST',
  'sass / scss': 'Sass / SCSS',
};

export function normalizeTech(name) {
  if (!name) return '';
  const cleaned = String(name)
    .replace(/\s+\d+(\.\d+)?$/, '') // tira versão final: "React 19" -> "React"
    .trim();
  const key = cleaned.toLowerCase();
  return LABELS[key] || cleaned;
}

export function projectTechs(project) {
  return Array.from(new Set((project.stack || []).map(normalizeTech)));
}

// Filtros derivados dos projetos: [{ label, count }], mais usados primeiro.
export function deriveFilters(projects) {
  const counts = new Map();
  projects.forEach((project) => {
    projectTechs(project).forEach((tech) => {
      counts.set(tech, (counts.get(tech) || 0) + 1);
    });
  });
  return Array.from(counts.entries())
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'pt-BR'));
}

export function projectMatchesFilter(project, filter) {
  if (!filter || filter === 'Todos') return true;
  return projectTechs(project).includes(filter);
}

// Em quantos dos projetos (de `projects`) a tecnologia aparece.
// Compara pelo nome normalizado, então "React" casa com "React 19".
export function countProjectsUsing(tech, projects) {
  const target = normalizeTech(tech);
  // "Firebase / Firestore" deve casar com "Firebase" do projeto.
  const alt = target === 'Firebase' ? 'Firebase' : target;
  return projects.filter((project) => projectTechs(project).includes(alt)).length;
}

import React, { useMemo } from 'react';
import { deriveFilters } from './stackUtils';

// Filtro de projetos por stack, derivado do campo `stack` de cada projeto.
// Ex.: Todos (4) · TypeScript (3) · React (3) · Next.js (2) ·
// JavaScript puro (1) — só a Pokédex.
function ProjectFilters({ projects, active, onChange }) {
  const filters = useMemo(
    () => [{ label: 'Todos', count: projects.length }, ...deriveFilters(projects)],
    [projects]
  );

  return (
    <div className="v2-filters" role="group" aria-label="Filtrar projetos por tecnologia">
      {filters.map((filter) => (
        <button
          key={filter.label}
          type="button"
          className={`v2-filter${active === filter.label ? ' is-active' : ''}`}
          aria-pressed={active === filter.label}
          onClick={() => onChange(filter.label)}
        >
          {filter.label}
          <span>{filter.count}</span>
        </button>
      ))}
    </div>
  );
}

export default ProjectFilters;

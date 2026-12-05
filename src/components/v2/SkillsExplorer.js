import React, { useEffect, useState } from 'react';
import { countProjectsUsing } from './stackUtils';

// Tecnologias em abas (os 3 skillGroups originais) com barras animadas.
// A barra NÃO é nível de proficiência inventado: é "presente em X de 4
// projetos", calculado a partir do `stack` dos 4 projetos. Tecnologias que
// não estão em nenhum projeto são rotuladas "Formação / repertório".
function SkillsExplorer({ skillGroups, projects }) {
  const [active, setActive] = useState(0);
  const [animate, setAnimate] = useState(false);
  const group = skillGroups[active];

  useEffect(() => {
    setAnimate(false);
    const frame = window.requestAnimationFrame(() => setAnimate(true));
    return () => window.cancelAnimationFrame(frame);
  }, [active]);

  return (
    <div className="v2-skills">
      <div className="v2-skills__tabs" role="tablist" aria-label="Grupos de tecnologias">
        {skillGroups.map((item, index) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            aria-selected={active === index}
            className={`v2-skills__tab${active === index ? ' is-active' : ''}`}
            onClick={() => setActive(index)}
          >
            <span>0{index + 1}</span>
            {item.title}
          </button>
        ))}
      </div>

      <div className="v2-skills__panel" role="tabpanel">
        <p className="v2-skills__desc">{group.description}</p>
        <ul className="v2-skills__list">
          {group.items.map((item) => {
            const count = countProjectsUsing(item, projects);
            const percent = projects.length ? (count / projects.length) * 100 : 0;
            const label =
              count > 0
                ? `presente em ${count} de ${projects.length} projetos`
                : 'Formação / repertório';
            return (
              <li key={item} className="v2-skill">
                <div className="v2-skill__head">
                  <strong>{item}</strong>
                  <span>{label}</span>
                </div>
                <div
                  className="v2-skill__track"
                  role="progressbar"
                  aria-label={`${item}: ${label}`}
                  aria-valuemin="0"
                  aria-valuemax={projects.length}
                  aria-valuenow={count}
                >
                  <span
                    className={`v2-skill__fill${count === 0 ? ' is-repertorio' : ''}`}
                    style={{ width: animate ? `${count === 0 ? 12 : percent}%` : '0%' }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
        <p className="v2-skills__note">
          As barras contam em quantos dos 4 projetos publicados cada tecnologia aparece — não é uma
          autoavaliação de nível.
        </p>
      </div>
    </div>
  );
}

export default SkillsExplorer;

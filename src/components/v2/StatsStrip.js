import React from 'react';

// Faixa de números corrigida (v2), logo após o hero e antes de #sobre.
// IMPORTANTE (CSS em portfolio-v2.scss):
// - `.stat > b { white-space: nowrap; }` mantém "20+" e "1 de 50" numa linha só.
// - `.stat > span { display: block; }` vale SÓ para o rótulo (filho direto).
// - NUNCA usar `.stat span { display: block; }` genérico: ele também atinge
//   o <span> dentro do <b> e joga o "+" (e o "de 50") para a linha de baixo.
const STATS = [
  {
    value: <>4</>,
    label: 'projetos publicados e no ar, de plataformas completas a sites institucionais',
  },
  {
    value: (
      <>
        20<span>+</span>
      </>
    ),
    label: 'tecnologias aplicadas entre front-end, back-end, dados e ferramentas',
  },
  {
    value: (
      <>
        1 <span>de 50</span>
      </>
    ),
    label: 'selecionado entre 3.000+ candidatos no Orion Bootcamp',
  },
  {
    value: <>2</>,
    label: 'bootcamps full-stack concluídos: Le Wagon e New Rizon',
  },
];

function StatsStrip() {
  return (
    <section className="v2-stats" aria-label="Números em destaque">
      <div className="page-shell v2-stats__grid">
        {STATS.map((stat) => (
          <article className="stat" key={stat.label}>
            <b>{stat.value}</b>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default StatsStrip;

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export const CONTACT_EMAIL = 'felipe.abdo.ti@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/felipeabdo/';
export const GITHUB_URL = 'https://github.com/felipeabdo';

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    return true;
  } catch (error) {
    return false;
  }
}

// Modo Recrutador: resumo de 30 segundos, só com dados já presentes no
// portfólio original. Sem backend, sem dados novos.
function RecruiterMode({ open, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    setCopied(false);
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    const ok = await copyEmail();
    setCopied(ok);
  };

  return createPortal(
    <div className="v2-overlay" role="presentation" onClick={onClose}>
      <div
        className="v2-recruiter"
        role="dialog"
        aria-modal="true"
        aria-label="Modo recrutador — resumo rápido"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="v2-recruiter__head">
          <p className="eyebrow">MODO RECRUTADOR · RESUMO DE 30 SEGUNDOS</p>
          <button type="button" className="v2-close" onClick={onClose} aria-label="Fechar">
            ×
          </button>
        </div>
        <h2>Felipe Barroso Abdo</h2>
        <p className="v2-recruiter__role">Desenvolvedor web · Brasília, DF</p>
        <ul className="v2-recruiter__list">
          <li>
            <strong>Formação:</strong> Análise e Desenvolvimento de Sistemas no IESB, penúltimo
            período.
          </li>
          <li>
            <strong>Foco atual:</strong> React, Next.js e TypeScript, com aplicações web completas.
          </li>
          <li>
            <strong>Projetos:</strong> 4 projetos publicados e no ar, de plataformas completas a
            sites institucionais.
          </li>
          <li>
            <strong>Bootcamps:</strong> 2 concluídos — Le Wagon e New Rizon (Orion Bootcamp:
            selecionado entre mais de 3.000 candidatos para uma turma de 50).
          </li>
          <li>
            <strong>Diferencial:</strong> trajetória anterior em comunicação, marketing, design,
            direção de arte e redação — olhar para identidade, mensagem e experiência.
          </li>
        </ul>
        <div className="v2-recruiter__actions">
          <button type="button" className="button button-primary" onClick={handleCopy}>
            {copied ? 'E-mail copiado ✓' : 'Copiar e-mail'}
          </button>
          <a className="button button-quiet" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a className="button button-quiet" href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
        <p className="v2-recruiter__email">{CONTACT_EMAIL}</p>
      </div>
    </div>,
    document.body
  );
}

export default RecruiterMode;

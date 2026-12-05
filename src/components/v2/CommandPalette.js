import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CONTACT_EMAIL, copyEmail } from './RecruiterMode';

// Paleta de comandos (Ctrl+K / Cmd+K): navegar, abrir projeto ao vivo/repo,
// copiar e-mail e abrir o Modo Recrutador. O atalho de teclado fica no
// Home.js; aqui só a busca e a lista.
function CommandPalette({ open, onClose, onOpenRecruiter, projects, navigation }) {
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const commands = useMemo(() => {
    const list = [];
    navigation.forEach((item) => {
      list.push({
        id: `nav-${item.href}`,
        label: `Ir para ${item.label}`,
        hint: item.href,
        run: () => {
          window.location.hash = item.href;
        },
      });
    });
    projects.forEach((project) => {
      list.push({
        id: `live-${project.id}`,
        label: `Abrir site ao vivo — ${project.title}`,
        hint: project.previewUrl || project.liveUrl,
        run: () => window.open(project.liveUrl, '_blank', 'noopener,noreferrer'),
      });
      list.push({
        id: `repo-${project.id}`,
        label: `Abrir repositório — ${project.title}`,
        hint: 'GitHub',
        run: () => window.open(project.repoUrl, '_blank', 'noopener,noreferrer'),
      });
    });
    list.push({
      id: 'copy-email',
      label: copied ? 'E-mail copiado ✓' : `Copiar e-mail — ${CONTACT_EMAIL}`,
      hint: 'contato',
      keepOpen: true,
      run: async () => {
        const ok = await copyEmail();
        setCopied(ok);
      },
    });
    list.push({
      id: 'recruiter',
      label: 'Abrir Modo Recrutador',
      hint: 'resumo de 30 segundos',
      run: () => onOpenRecruiter(),
    });
    return list;
  }, [projects, navigation, onOpenRecruiter, copied]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return commands;
    return commands.filter(
      (command) =>
        command.label.toLowerCase().includes(term) || command.hint.toLowerCase().includes(term)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setHighlight(0);
    setCopied(false);
    const timer = window.setTimeout(() => inputRef.current && inputRef.current.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setHighlight(0);
  }, [query]);

  if (!open) return null;

  const runCommand = (command) => {
    if (!command) return;
    command.run();
    if (!command.keepOpen) onClose();
  };

  const onKeyDown = (event) => {
    if (event.key === 'Escape') onClose();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlight((value) => Math.min(value + 1, filtered.length - 1));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlight((value) => Math.max(value - 1, 0));
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(filtered[highlight]);
    }
  };

  return createPortal(
    <div className="v2-overlay v2-overlay--palette" role="presentation" onClick={onClose}>
      <div
        className="v2-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Paleta de comandos"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          ref={inputRef}
          className="v2-palette__input"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Buscar seção, projeto, contato…"
          aria-label="Buscar comando"
        />
        <ul className="v2-palette__list">
          {filtered.map((command, index) => (
            <li key={command.id}>
              <button
                type="button"
                className={`v2-palette__item${index === highlight ? ' is-highlighted' : ''}`}
                onMouseEnter={() => setHighlight(index)}
                onClick={() => runCommand(command)}
              >
                <span>{command.label}</span>
                <small>{command.hint}</small>
              </button>
            </li>
          ))}
          {filtered.length === 0 ? (
            <li className="v2-palette__empty">Nenhum comando encontrado.</li>
          ) : null}
        </ul>
        <p className="v2-palette__foot">
          <kbd>↑</kbd>
          <kbd>↓</kbd> navegar · <kbd>Enter</kbd> abrir · <kbd>Esc</kbd> fechar
        </p>
      </div>
    </div>,
    document.body
  );
}

export default CommandPalette;

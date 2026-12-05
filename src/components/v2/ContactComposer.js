import React, { useState } from 'react';
import { CONTACT_EMAIL, copyEmail } from './RecruiterMode';

// Compositor de mensagem: monta um mailto: para felipe.abdo.ti@gmail.com
// com assunto e corpo preenchidos e abre o aplicativo de e-mail do visitante.
// Não há backend e nada é enviado sozinho.
const TYPES = [
  { value: 'oportunidade', label: 'Oportunidade de trabalho' },
  { value: 'projeto', label: 'Projeto' },
  { value: 'parceria', label: 'Parceria' },
  { value: 'outro', label: 'Outro' },
];

function ContactComposer() {
  const [nome, setNome] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [tipo, setTipo] = useState('oportunidade');
  const [mensagem, setMensagem] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const tipoLabel = (TYPES.find((item) => item.value === tipo) || TYPES[0]).label;
    const subject = `[Portfólio] ${tipoLabel} — ${nome.trim()}${empresa.trim() ? ` (${empresa.trim()})` : ''}`;
    const body = [
      `Nome: ${nome.trim()}`,
      empresa.trim() ? `Empresa: ${empresa.trim()}` : null,
      `Tipo de contato: ${tipoLabel}`,
      '',
      mensagem.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopy = async () => {
    const ok = await copyEmail();
    setCopied(ok);
  };

  return (
    <form className="v2-composer" onSubmit={handleSubmit}>
      <div className="v2-composer__head">
        <h3>Montar uma mensagem</h3>
        <p>Preencha e abra já pronta no seu aplicativo de e-mail. Nada é enviado sozinho.</p>
      </div>
      <div className="v2-composer__grid">
        <label>
          Seu nome *
          <input
            type="text"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            required
            autoComplete="name"
            placeholder="Como posso te chamar?"
          />
        </label>
        <label>
          Empresa
          <input
            type="text"
            value={empresa}
            onChange={(event) => setEmpresa(event.target.value)}
            autoComplete="organization"
            placeholder="Empresa ou organização (opcional)"
          />
        </label>
        <label>
          Tipo de contato
          <select value={tipo} onChange={(event) => setTipo(event.target.value)}>
            {TYPES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="v2-composer__message">
        Mensagem *
        <textarea
          value={mensagem}
          onChange={(event) => setMensagem(event.target.value)}
          required
          rows="5"
          placeholder="Conte um pouco sobre a oportunidade, o projeto ou a ideia…"
        />
      </label>
      <div className="v2-composer__actions">
        <button type="submit" className="button v2-composer__submit">
          Abrir no meu e-mail ↗
        </button>
        <button type="button" className="button v2-composer__copy" onClick={handleCopy}>
          {copied ? 'E-mail copiado ✓' : `Copiar ${CONTACT_EMAIL}`}
        </button>
      </div>
    </form>
  );
}

export default ContactComposer;

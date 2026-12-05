import React, { useEffect, useState } from 'react';

// Relógio ao vivo de Brasília (America/Sao_Paulo), formato HH:MM:SS.
function formatNow() {
  return new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date());
}

function BrasiliaClock() {
  const [time, setTime] = useState(formatNow);

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatNow()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="v2-clock" aria-label={`Horário de Brasília: ${time}`}>
      <span className="status-dot" aria-hidden="true" />
      <span>BRASÍLIA, DF</span>
      <strong>{time}</strong>
      <span>HORÁRIO LOCAL</span>
    </p>
  );
}

export default BrasiliaClock;

import React, { useEffect, useState } from 'react';

// Substitui o `.floating-code` estático original por um ciclo de digitação.
// A primeira linha é exatamente a original: const idea = build();
const LINES = [
  'const idea = build();',
  "const foco = 'React · Next.js · TypeScript';",
  'npm run build // 4 projetos no ar',
  'git push origin main',
];

function TypingTerminal() {
  const [text, setText] = useState(LINES[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(LINES[0]);
      return undefined;
    }
    let line = 0;
    let char = LINES[0].length;
    let deleting = false;
    let timer = 0;

    const step = () => {
      const current = LINES[line];
      if (!deleting) {
        if (char < current.length) {
          char += 1;
          setText(current.slice(0, char));
          timer = window.setTimeout(step, 55);
        } else {
          deleting = true;
          timer = window.setTimeout(step, 2200);
        }
      } else if (char > 0) {
        char -= 1;
        setText(current.slice(0, char));
        timer = window.setTimeout(step, 26);
      } else {
        deleting = false;
        line = (line + 1) % LINES.length;
        timer = window.setTimeout(step, 350);
      }
    };

    timer = window.setTimeout(step, 2200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <code className="v2-typing" aria-label={LINES[0]}>
      {text}
      <span className="v2-typing__caret" aria-hidden="true" />
    </code>
  );
}

export default TypingTerminal;

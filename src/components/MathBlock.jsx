import katex from 'katex';
import 'katex/dist/katex.min.css';

export function MathBlock({ latex, label }) {
  const equations = Array.isArray(latex) ? latex : [latex];

  return (
    <div className="math-block-card">
      {label && <div className="math-block-label">{label}</div>}
      <div className="math-block-lines">
        {equations.map((eq, idx) => {
          const html = katex.renderToString(eq, {
            displayMode: true,
            throwOnError: false,
          });
          return (
            <div
              key={idx}
              className="math-line"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        })}
      </div>
    </div>
  );
}

export function MathText({ text }) {
  if (typeof text !== 'string') return text;

  // Split by $$...$$ (display) or $...$ (inline)
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const expr = part.slice(2, -2).trim();
          const html = katex.renderToString(expr, {
            displayMode: true,
            throwOnError: false,
          });
          return (
            <span
              key={i}
              className="math-inline-display"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          const expr = part.slice(1, -1).trim();
          const html = katex.renderToString(expr, {
            displayMode: false,
            throwOnError: false,
          });
          return (
            <span
              key={i}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

import { Link } from 'react-router-dom';
import CodeBlock from './CodeBlock';
import PageBanner from './PageBanner';
import { MathBlock, MathText } from './MathBlock';
import { THEORY_ROUTES } from '../data/routes';

export default function TheoryPage({ topic }) {
  const idx = THEORY_ROUTES.findIndex((r) => r.path === `/theory/${topic.slug}`);
  const prev = idx > 0 ? THEORY_ROUTES[idx - 1] : null;
  const next = idx >= 0 && idx < THEORY_ROUTES.length - 1 ? THEORY_ROUTES[idx + 1] : null;

  return (
    <article>
      <PageBanner
        title={topic.title}
        subtitle={`${topic.group} — ${topic.subtitle}`}
      />

      <div className="content-container">

      {/* 1. Introduction */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge theory">1</span>
          Introduction
        </h2>
        <div className="prose">
          {topic.introduction.map((p, i) => (
            <p key={i}><MathText text={p} /></p>
          ))}
        </div>
      </section>

      {/* 2. Description */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge theory">2</span>
          Description
        </h2>
        <div className="prose">
          {topic.description.map((p, i) => (
            <p key={i}><MathText text={p} /></p>
          ))}
          {topic.equations && topic.equations.map((eqBlock, i) => (
            <MathBlock key={i} label={eqBlock.label} latex={eqBlock.lines} />
          ))}
          {topic.keyPoints && (
            <ul>
              {topic.keyPoints.map((pt, i) => (
                <li key={i}>
                  <strong>{pt.label}:</strong> <MathText text={pt.detail} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 3. Examples (minimum 3) */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge theory">3</span>
          Worked Examples (Minimum 3)
        </h2>
        {topic.examples.map((ex, i) => (
          <div key={i} className="example-box">
            <div className="example-title">Example {i + 1}: <MathText text={ex.title} /></div>
            <div className="prose">
              {ex.steps.map((s, j) => (
                <p key={j}><MathText text={s} /></p>
              ))}
              {ex.equations && (
                <MathBlock label={ex.equations.label} latex={ex.equations.lines} />
              )}
            </div>
          </div>
        ))}
      </section>

      {/* 4. Algorithm – Pseudocode */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge theory">4</span>
          Algorithm – Pseudocode
        </h2>
        <CodeBlock
          code={topic.pseudocode}
          title={`${topic.title} Pseudocode`}
          language="pseudocode"
        />
      </section>

      {/* 5. Time Complexity Analysis */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge theory">5</span>
          Time & Space Complexity Analysis
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Metric / Case</th>
                <th>Complexity</th>
                <th>Explanation</th>
              </tr>
            </thead>
            <tbody>
              {topic.complexity.map((row, i) => (
                <tr key={i}>
                  <td><strong>{row.caseName}</strong></td>
                  <td><MathText text={row.value} /></td>
                  <td><MathText text={row.note} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. Applications */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge theory">6</span>
          Applications
        </h2>
        <div className="prose">
          <ul>
            {topic.applications.map((app, i) => (
              <li key={i}>
                <strong>{app.domain}:</strong> {app.detail}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* References */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge theory">Ref</span>
          References
        </h2>
        <div className="prose">
          <ul>
            {topic.references.map((ref, i) => (
              <li key={i}>{ref}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="page-pager">
        {prev ? (
          <Link to={prev.path} className="pager-btn">
            <span className="pager-label">← Previous Theory</span>
            <span className="pager-title">{prev.shortTitle}</span>
          </Link>
        ) : <div />}
        {next && (
          <Link to={next.path} className="pager-btn next">
            <span className="pager-label">Next Theory →</span>
            <span className="pager-title">{next.shortTitle}</span>
          </Link>
        )}
      </div>
      </div>
    </article>
  );
}

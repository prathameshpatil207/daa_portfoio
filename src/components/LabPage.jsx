import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { ExternalLink, Image as ImageIcon } from 'lucide-react';
import CodeBlock from './CodeBlock';
import PageBanner from './PageBanner';
import { MathBlock, MathText } from './MathBlock';
import { LAB_ROUTES } from '../data/routes';
import { PORTFOLIO_CONFIG } from '../config';

function ScreenshotCard({ slug, shot }) {
  const [imgError, setImgError] = useState(false);
  const imgSrc = `/screenshots/${slug}/${encodeURIComponent(shot.file)}`;

  return (
    <div className="screenshot-card">
      <div className="screenshot-card-header">{shot.label}</div>
      {!imgError ? (
        <img
          src={imgSrc}
          alt={shot.label}
          className="screenshot-img"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="screenshot-placeholder">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, marginBottom: '0.4rem' }}>
            <ImageIcon size={15} />
            <span>Awaiting Screenshot</span>
          </div>
          <p style={{ margin: '0 0 0.5rem' }}>
            Place your execution screenshot at <code>public/screenshots/{slug}/{shot.file}</code>.
          </p>
          <pre
            style={{
              margin: 0,
              padding: '0.6rem',
              borderRadius: '6px',
              background: '#0f172a',
              color: '#cbd5e1',
              fontSize: '0.73rem',
              overflowX: 'auto',
            }}
          >
            {shot.expectedPreview}
          </pre>
        </div>
      )}
    </div>
  );
}

export default function LabPage({ lab }) {
  const idx = LAB_ROUTES.findIndex((r) => r.path === `/lab/${lab.slug}`);
  const prev = idx > 0 ? LAB_ROUTES[idx - 1] : null;
  const next = idx >= 0 && idx < LAB_ROUTES.length - 1 ? LAB_ROUTES[idx + 1] : null;

  return (
    <article>
      <PageBanner
        title={lab.title}
        subtitle={`${lab.group} — ${lab.subtitle}`}
      />

      <div className="content-container">

      {/* 1. Introduction */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">1</span>
          Introduction
        </h2>
        <div className="prose">
          {lab.introduction.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* 2. Problem Definition */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">2</span>
          Problem Definition
        </h2>
        <div className="prose">
          <p>{lab.problemDefinition.statement}</p>
          <ul>
            <li><strong>Input:</strong> {lab.problemDefinition.input}</li>
            <li><strong>Output:</strong> {lab.problemDefinition.output}</li>
            <li><strong>Constraints:</strong> {lab.problemDefinition.constraints}</li>
          </ul>
        </div>
      </section>

      {/* 3. C++ Code */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">3</span>
          C++ Code (Well-Commented)
        </h2>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.6rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          <span>File: <code>{lab.cppFile}</code> · Compile: <code>g++ -O2 -std=c++17 {lab.cppFile} -o {lab.slug}</code></span>
          <a
            href={lab.driveUrl || PORTFOLIO_CONFIG.sourceCodeRepoUrl}
            target="_blank"
            rel="noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}
          >
            View Source on Google Drive <ExternalLink size={14} />
          </a>
        </div>
        <CodeBlock code={lab.cppCode} title={lab.cppFile} language="cpp" />
      </section>

      {/* 4. Dry Run / Execution Trace */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">4</span>
          Dry Run / Execution Trace
        </h2>
        <div className="example-box lab-trace">
          <div className="example-title"><MathText text={lab.dryRun.title} /></div>
          <div className="prose">
            <ol>
              {lab.dryRun.steps.map((s, i) => (
                <li key={i}><MathText text={s} /></li>
              ))}
            </ol>
            {lab.dryRun.equations && (
              <MathBlock label={lab.dryRun.equations.label} latex={lab.dryRun.equations.lines} />
            )}
          </div>
        </div>
      </section>

      {/* 5. Test Cases */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">5</span>
          Test Cases (Normal, Boundary & Special)
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID & Type</th>
                <th>Input</th>
                <th>Expected Output</th>
                <th>Actual Output</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {lab.testCases.map((tc) => (
                <tr key={tc.id}>
                  <td>
                    <strong>{tc.id}</strong>{' '}
                    <span className="badge-type">{tc.type}</span>
                  </td>
                  <td><code>{tc.input}</code></td>
                  <td>{tc.expected}</td>
                  <td>{tc.actual}</td>
                  <td><span className="badge-pass">{tc.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. Sample Input & Output Screenshots */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">6</span>
          Sample Input and Output (Screenshots — Minimum 3 Test Cases)
        </h2>
        <div className="screenshot-grid">
          {lab.screenshots.map((shot) => (
            <ScreenshotCard key={shot.file} slug={lab.slug} shot={shot} />
          ))}
        </div>
      </section>

      {/* 7. Time Complexity Analysis */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">7</span>
          Time & Space Complexity Analysis
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Case</th>
                <th>Time Complexity</th>
                <th>Space Complexity</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {lab.complexity.map((c, i) => (
                <tr key={i}>
                  <td><strong>{c.caseName}</strong></td>
                  <td><MathText text={c.time} /></td>
                  <td><MathText text={c.space} /></td>
                  <td><MathText text={c.note} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. Performance Observation */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">8</span>
          Performance Observation (Table & Graph)
        </h2>
        <p style={{ marginTop: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          Measured using <code>g++ -O2 -std=c++17</code> with <code>--bench</code> mode on Windows (x86_64).
        </p>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>{lab.benchmark.xLabel}</th>
                {lab.benchmark.series.map((s) => (
                  <th key={s.key}>{s.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lab.benchmark.data.map((row, i) => (
                <tr key={i}>
                  <td><strong>{row.n}</strong></td>
                  {lab.benchmark.series.map((s) => (
                    <td key={s.key}>{row[s.key]} ms</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ width: '100%', height: 300, marginTop: '1.25rem' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lab.benchmark.data} margin={{ top: 10, right: 20, left: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="n" stroke="#475569" fontSize={12} />
              <YAxis stroke="#475569" fontSize={12} unit=" ms" />
              <Tooltip />
              <Legend />
              {lab.benchmark.series.map((s) => (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.name}
                  stroke={s.color}
                  strokeWidth={2.5}
                  dot={{ r: 4 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 9. Comparison with Alternative Approach */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">9</span>
          Comparison with Alternative Approach
        </h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>{lab.comparison.primaryName}</th>
                <th>{lab.comparison.altName}</th>
              </tr>
            </thead>
            <tbody>
              {lab.comparison.rows.map((r, i) => (
                <tr key={i}>
                  <td><strong>{r.aspect}</strong></td>
                  <td>{r.primary}</td>
                  <td>{r.alt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 10. Brief Conclusion */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">10</span>
          Brief Conclusion
        </h2>
        <div className="prose">
          {Array.isArray(lab.conclusion) ? (
            <ul>
              {lab.conclusion.map((point, i) => (
                <li key={i}><MathText text={point} /></li>
              ))}
            </ul>
          ) : (
            <p><MathText text={lab.conclusion} /></p>
          )}
        </div>
      </section>

      {/* 11. References */}
      <section className="section-card">
        <h2 className="section-heading">
          <span className="step-badge lab">11</span>
          References
        </h2>
        <div className="prose">
          <ul>
            {lab.references.map((ref, i) => (
              <li key={i}>{ref}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="page-pager">
        {prev ? (
          <Link to={prev.path} className="pager-btn">
            <span className="pager-label">← Previous Lab</span>
            <span className="pager-title">{prev.shortTitle}</span>
          </Link>
        ) : <div />}
        {next && (
          <Link to={next.path} className="pager-btn next">
            <span className="pager-label">Next Lab →</span>
            <span className="pager-title">{next.shortTitle}</span>
          </Link>
        )}
      </div>
      </div>
    </article>
  );
}

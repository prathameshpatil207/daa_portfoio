import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code2, CheckCircle2 } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { PORTFOLIO_CONFIG } from '../config';
import { THEORY_ROUTES, LAB_ROUTES } from '../data/routes';

export default function HomePage() {
  return (
    <div>
      <PageBanner
        title={PORTFOLIO_CONFIG.studentPageTitle}
        subtitle={`${PORTFOLIO_CONFIG.course} — Complete Theory & Lab Self-Learning Submission`}
      />

      <div className="content-container">
        <div className="card-grid" style={{ marginBottom: '1.5rem' }}>
          <div className="section-card" style={{ marginBottom: 0 }}>
            <div className="part-tag theory">
              <BookOpen size={13} /> Part A · Theory ({THEORY_ROUTES.length} Topics)
            </div>
            <h2 style={{ margin: '0.35rem 0 0.5rem', fontSize: '1.25rem' }}>
              Algorithmic Concepts &amp; Analysis
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Each Theory sub-page strictly follows the required flow: Introduction, Description,
              3+ Worked Examples, Pseudocode, Complexity Analysis, Applications, and References.
            </p>
            <Link to="/theory" className="topic-card-footer theory">
              Explore Part A: Theory <ArrowRight size={15} />
            </Link>
          </div>

          <div className="section-card" style={{ marginBottom: 0 }}>
            <div className="part-tag lab">
              <Code2 size={13} /> Part B · Lab ({LAB_ROUTES.length} Topics)
            </div>
            <h2 style={{ margin: '0.35rem 0 0.5rem', fontSize: '1.25rem' }}>
              C++ Implementations &amp; Benchmarks
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Each Lab sub-page follows the required 11-step flow: Introduction, Problem Definition,
              Well-Commented C++ Code, Dry Run, Test Cases, Output Screenshots, Complexity, Benchmark
              Table &amp; Graph, Comparison, Conclusion, and References.
            </p>
            <Link to="/lab" className="topic-card-footer lab">
              Explore Part B: Lab <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <section className="section-card">
          <h2 className="section-heading">
            <CheckCircle2 size={18} color="var(--accent-theory)" />
            Submission Checklist &amp; Structure
          </h2>
          <div className="prose">
            <ul>
              <li>
                <strong>Unified Portfolio Link:</strong> Both Part A (Theory) and Part B (Lab) are
                hosted together with dedicated sub-pages for every topic.
              </li>
              <li>
                <strong>Strict Content Ordering:</strong> Every sub-page preserves the exact numbered
                section sequence specified in the Self-Learning Submission Guidelines.
              </li>
              <li>
                <strong>Google Sites Embed Ready:</strong> Configured with <code>frame-ancestors *</code>{' '}
                and SPA rewrites on Vercel so sub-pages load cleanly inside Google Sites.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

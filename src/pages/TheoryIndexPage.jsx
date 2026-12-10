import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { THEORY_ROUTES } from '../data/routes';

export default function TheoryIndexPage() {
  return (
    <div>
      <PageBanner
        title="Theory Self-Learning Topics"
        subtitle="Master Theorem, Classic Design Paradigms, Skip Lists, Boyer–Moore, and Branch-and-Bound TSP."
      />

      <div className="content-container">
        <div className="card-grid">
          {THEORY_ROUTES.map((item) => (
            <Link key={item.path} to={item.path} className="topic-card">
              <div>
                <span className="badge-type">{item.group}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
              <span className="topic-card-footer theory">
                Open Theory Sub-page <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

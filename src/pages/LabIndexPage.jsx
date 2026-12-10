import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { LAB_ROUTES } from '../data/routes';

export default function LabIndexPage() {
  return (
    <div>
      <PageBanner
        title="Algorithms Lab Implementations"
        subtitle="Standalone C++17 implementations, test cases, execution screenshots, empirical benchmarks, and comparative analysis."
      />

      <div className="content-container">
        <div className="card-grid">
          {LAB_ROUTES.map((item) => (
            <Link key={item.path} to={item.path} className="topic-card">
              <div>
                <span className="badge-type">{item.group}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
              <span className="topic-card-footer lab">
                Open Lab Sub-page <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

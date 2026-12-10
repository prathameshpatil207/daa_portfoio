import { User, Cpu, Compass, HeartHandshake, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const SKILL_GROUPS = [
  { label: 'Programming Languages', items: ['C++', 'JavaScript'] },
  { label: 'Frontend', items: ['HTML', 'CSS', 'React'] },
  { label: 'Backend', items: ['Node.js'] },
  { label: 'Database', items: ['SQL'] },
  { label: 'Other Interests', items: ['AI/ML', 'Problem Solving', 'Software Development'] },
];

const INTERESTS = [
  'Artificial Intelligence & Machine Learning',
  'Web Development',
  'Space & Astronomy',
  'Competitive Programming',
  'Emerging Technologies',
];

const HOBBIES = [
  'Solving coding challenges',
  'Exploring new technologies',
  'Learning about science and space',
  'Building personal projects',
];

export default function AboutPage() {
  return (
    <article>
      <PageBanner
        title="Prathamesh Patil"
        subtitle="USN: 01FE25BCS343 · Roll No: 620 · Computer Science Engineering"
      />

      <div className="content-container">
        <section className="section-card">
          <h2 className="section-heading">
            <User size={18} color="var(--teal-mid)" />
            Introduction
          </h2>
          <div className="prose">
            <p>
              I&apos;m a Computer Science Engineering student passionate about building web
              applications, solving problems, and exploring emerging technologies.
            </p>
          </div>
        </section>

        <section className="section-card">
          <h2 className="section-heading">
            <Sparkles size={18} color="var(--teal-mid)" />
            About Me
          </h2>
          <div className="prose">
            <ul>
              <li>
                Currently pursuing Computer Science Engineering at{' '}
                <strong>KLE Technological University, Hubballi</strong>.
              </li>
              <li>
                I enjoy turning ideas into functional applications and continuously improving my
                technical skills across web development, artificial intelligence, computer science,
                and space exploration.
              </li>
              <li>
                I believe in learning by building and understanding concepts rather than just
                memorizing them.
              </li>
            </ul>
          </div>
        </section>

        <section className="section-card">
          <h2 className="section-heading">
            <Cpu size={18} color="var(--teal-mid)" />
            Skills
          </h2>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Technologies &amp; Focus Areas</th>
                </tr>
              </thead>
              <tbody>
                {SKILL_GROUPS.map((group) => (
                  <tr key={group.label}>
                    <td><strong>{group.label}</strong></td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {group.items.map((item) => (
                          <span key={item} className="badge-type">{item}</span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="card-grid" style={{ marginBottom: '1.25rem' }}>
          <section className="section-card" style={{ marginBottom: 0 }}>
            <h2 className="section-heading">
              <Compass size={18} color="var(--teal-mid)" />
              Interests
            </h2>
            <div className="prose">
              <ul>
                {INTERESTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="section-card" style={{ marginBottom: 0 }}>
            <h2 className="section-heading">
              <HeartHandshake size={18} color="var(--teal-mid)" />
              Hobbies
            </h2>
            <div className="prose">
              <ul>
                {HOBBIES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <section className="section-card">
          <div className="prose">
            <p>
              I&apos;m always open to connecting with fellow developers, collaborating on interesting
              projects, and exploring new opportunities.
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}

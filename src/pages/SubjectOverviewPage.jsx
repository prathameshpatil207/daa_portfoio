import { BookMarked, Compass, Layers, Cpu, Lightbulb } from 'lucide-react';
import PageBanner from '../components/PageBanner';

const IMPORTANCE_POINTS = [
  'Developing strong problem-solving and logical reasoning skills.',
  'Understanding the efficiency of algorithms using time and space complexity.',
  'Learning to optimize programs for better performance.',
  'Building a strong foundation for Data Structures and Algorithms, competitive programming, and technical interviews.',
  'Understanding how efficient algorithms power real-world systems such as search engines, navigation systems, databases, and large-scale software.',
  'Learning to select the most appropriate algorithm for a given computational problem.',
];

const SYLLABUS_MODULES = [
  {
    title: '1. Foundations and Algorithm Analysis',
    topics: [
      'Algorithm design philosophy and problem-solving approaches',
      'Time and space complexity',
      'Order of growth and efficiency classes',
      'Asymptotic notations: Big O, Omega, and Theta',
      'Analysis of iterative and recursive algorithms',
      'Recurrence relations, recurrence trees, substitution method, and Master Theorem',
    ],
  },
  {
    title: '2. Classic Algorithmic Design Paradigms',
    topics: [
      'Brute Force and Exhaustive Search (Sequential Search, Selection Sort, Bubble Sort, Brute Force String Matching)',
      'Divide and Conquer (Merge Sort, Quick Sort, Large Integer Multiplication, Strassen’s Matrix Multiplication)',
      'Graph fundamentals and graph representations',
      'Depth First Search (DFS) and Breadth First Search (BFS)',
      'Topological Sorting',
      'Generating permutations, combinations, and subsets',
    ],
  },
  {
    title: '3. Advanced Data Structures',
    topics: [
      'Tree fundamentals and Binary Search Trees (BST)',
      'AVL Trees and tree rotations',
      'Red-Black Trees',
      'Tries',
      'Heaps and Heap Sort',
      'Sparse Tables',
      'Segment Trees',
      'Fenwick Trees (Binary Indexed Trees)',
      'Skip Lists',
    ],
  },
  {
    title: '4. Computing Principles and Graph Algorithms',
    topics: [
      'Edge Relaxation and Disjoint Set Union (DSU)',
      'Hashing, Prefix and Suffix Arrays',
      'Greedy Algorithm Technique',
      'Minimum Spanning Trees: Kruskal’s and Prim’s Algorithms',
      'Shortest Paths: Dijkstra’s and Bellman–Ford Algorithms',
      'All-Pairs & Transitive Closure: Floyd’s and Warshall’s Algorithms',
    ],
  },
  {
    title: '5. Dynamic Programming and Space-Time Tradeoffs',
    topics: [
      'Dynamic Programming fundamentals: Optimal Substructure and Overlapping Subproblems',
      '0/1 Knapsack Problem and Computing Binomial Coefficients',
      'Longest Common Subsequence (LCS)',
      'Matrix Chain Multiplication',
      'Input Enhancement in String Matching',
      'Horspool’s Algorithm, KMP Algorithm, and Boyer–Moore Pattern Matching',
    ],
  },
  {
    title: '6. Algorithm Limitations, Backtracking, and Intractability',
    topics: [
      'Lower Bound Theory and Decision Trees',
      'Complexity Classes: P, NP, NP-Hard, and NP-Complete',
      'Backtracking: N-Queens Problem and Sum of Subsets Problem',
      'Branch and Bound: Traveling Salesperson Problem (TSP)',
      'Introduction to Approximation Algorithms',
    ],
  },
];

const SKILLS_DEVELOPED = [
  'Analytical and logical problem-solving',
  'Algorithm design and optimization',
  'Time and space complexity analysis',
  'Understanding and implementing advanced data structures',
  'Graph-based problem-solving',
  'Recursive thinking and mathematical reasoning',
  'Comparing multiple approaches to identify efficient solutions',
  'Writing efficient and optimized code',
];

export default function SubjectOverviewPage() {
  return (
    <article>
      <PageBanner
        title="Design and Analysis of Algorithms (DAA)"
        subtitle="Course Code: 26ECSC202 · KLE Technological University, Hubballi"
      />

      <div className="content-container">
        {/* About the Subject */}
        <section className="section-card">
          <h2 className="section-heading">
            <BookMarked size={18} color="var(--teal-mid)" />
            About the Subject
          </h2>
          <div className="prose">
            <p>
              <strong>Design and Analysis of Algorithms (26ECSC202)</strong> is a core Computer
              Science subject focused on developing efficient, reliable solutions to computational
              problems. It covers how to design algorithms systematically, evaluate their asymptotic
              performance, optimize time and space complexity, and select the right strategy for a
              given problem.
            </p>
            <p>
              The course emphasizes logical reasoning, mathematical rigor, and understanding why one
              algorithmic approach scales better than another as input sizes grow.
            </p>
          </div>
        </section>

        {/* Importance of DAA */}
        <section className="section-card">
          <h2 className="section-heading">
            <Compass size={18} color="var(--teal-mid)" />
            Importance of DAA in Computer Science
          </h2>
          <div className="prose">
            <ul>
              {IMPORTANCE_POINTS.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* What I Have Learned */}
        <section className="section-card">
          <h2 className="section-heading">
            <Layers size={18} color="var(--teal-mid)" />
            What I Have Learned
          </h2>
          <div className="card-grid">
            {SYLLABUS_MODULES.map((mod) => (
              <div
                key={mod.title}
                style={{
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '10px',
                  padding: '1.05rem 1.15rem',
                }}
              >
                <h3 style={{ margin: '0 0 0.6rem', fontSize: '0.98rem', color: 'var(--teal-deepest)' }}>
                  {mod.title}
                </h3>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {mod.topics.map((t) => (
                    <li key={t} style={{ marginBottom: '0.3rem' }}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Developed */}
        <section className="section-card">
          <h2 className="section-heading">
            <Cpu size={18} color="var(--teal-mid)" />
            Skills Developed
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
            {SKILLS_DEVELOPED.map((skill) => (
              <span
                key={skill}
                className="badge-type"
                style={{ padding: '0.38rem 0.8rem', fontSize: '0.84rem' }}
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Personal Learning Perspective */}
        <section className="section-card">
          <h2 className="section-heading">
            <Lightbulb size={18} color="var(--teal-mid)" />
            Personal Learning Perspective
          </h2>
          <div className="prose">
            <p>
              Studying Design and Analysis of Algorithms has taught me that programming is not just
              about writing code that produces a correct answer—it is about designing a solution
              that scales efficiently under real-world time and memory constraints. Rather than
              memorizing algorithms, I have focused on understanding the reasoning behind each
              paradigm, tracing how decisions affect asymptotic bounds, and empirically comparing
              alternative approaches to make informed engineering trade-offs.
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}

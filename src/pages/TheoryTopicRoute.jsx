import { useParams, Navigate } from 'react-router-dom';
import TheoryPage from '../components/TheoryPage';
import { THEORY_TOPICS } from '../data/theoryTopics';

export default function TheoryTopicRoute() {
  const { slug } = useParams();
  const topic = THEORY_TOPICS[slug];
  if (!topic) return <Navigate to="/theory" replace />;
  return <TheoryPage topic={topic} />;
}

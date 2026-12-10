import { useParams, Navigate } from 'react-router-dom';
import LabPage from '../components/LabPage';
import { LAB_TOPICS } from '../data/labTopics';

export default function LabTopicRoute() {
  const { slug } = useParams();
  const lab = LAB_TOPICS[slug];
  if (!lab) return <Navigate to="/lab" replace />;
  return <LabPage lab={lab} />;
}

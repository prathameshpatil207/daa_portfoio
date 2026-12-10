import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SubjectOverviewPage from './pages/SubjectOverviewPage';
import TheoryIndexPage from './pages/TheoryIndexPage';
import LabIndexPage from './pages/LabIndexPage';
import TheoryTopicRoute from './pages/TheoryTopicRoute';
import LabTopicRoute from './pages/LabTopicRoute';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/overview" element={<SubjectOverviewPage />} />
          <Route path="/subject-overview" element={<SubjectOverviewPage />} />
          <Route path="/theory" element={<TheoryIndexPage />} />
          <Route path="/theory/:slug" element={<TheoryTopicRoute />} />
          <Route path="/lab" element={<LabIndexPage />} />
          <Route path="/lab/:slug" element={<LabTopicRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

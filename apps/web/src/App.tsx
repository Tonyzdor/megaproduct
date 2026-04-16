import { Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { AuthCallback } from './pages/AuthCallback';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { SharedProject } from './pages/SharedProject';
import { NotFound } from './components/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/dashboard" element={<Navigate to="/projects" replace />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/projects/:id" element={<ProjectDetail />} />
      <Route path="/shared/:slug" element={<SharedProject />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

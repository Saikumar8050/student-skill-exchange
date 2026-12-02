import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Skills from './pages/Skills';
import Search from './pages/Search';
import Recommendations from './pages/Recommendations';
import SkillGap from './pages/SkillGap';
import Requests from './pages/Requests';
import Sessions from './pages/Sessions';
import Chat from './pages/Chat';
import Portfolio from './pages/Portfolio';
import Admin from './pages/Admin';
import LearningPaths from './pages/LearningPaths';
import LearningPathDetails from './pages/LearningPathDetails';
import LearningModule from './pages/LearningModule';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import JobRecommendations from './pages/JobRecommendations';
import SavedJobs from './pages/SavedJobs';
import CareerAssistant from './pages/CareerAssistant';
import Certificates from './pages/Certificates';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Leaderboard from './pages/Leaderboard';
import Applications from './pages/Applications';
import ResumeBuilder from './pages/ResumeBuilder';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/search" element={<Search />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/skill-gap" element={<SkillGap />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="/sessions" element={<Sessions />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/portfolio" element={<Portfolio />} />

        <Route path="/learning" element={<LearningPaths />} />
        <Route path="/learning/:id" element={<LearningPathDetails />} />
        <Route path="/learning/:id/module/:moduleId" element={<LearningModule />} />

        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/recommended" element={<JobRecommendations />} />
        <Route path="/jobs/saved" element={<SavedJobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />

        <Route path="/assistant" element={<CareerAssistant />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/resume" element={<ResumeBuilder />} />
      </Route>

      <Route element={<ProtectedRoute adminOnly />}>
        <Route path="/admin" element={<Admin />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

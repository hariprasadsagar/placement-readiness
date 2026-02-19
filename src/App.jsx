import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import Assessments from './pages/Assessments';
import Resources from './pages/Resources';
import Profile from './pages/Profile';
import Results from './pages/Results';
import PRPTest from './pages/PRPTest';
import PRPShip from './pages/PRPShip';
import PRPProof from './pages/PRPProof';
import AppShell from './components/AppShell';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<AppShell />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/assessments" element={<Assessments />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/results" element={<Results />} />
          <Route path="/prp/07-test" element={<PRPTest />} />
          <Route path="/prp/08-ship" element={<PRPShip />} />
          <Route path="/prp/proof" element={<PRPProof />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardShell } from './components/DashboardShell';
import { 
  LandingPage, 
  Dashboard, 
  Practice, 
  Assessments, 
  Resources, 
  Profile,
  JDAnalyzer,
  Results,
  HistoryPage,
  TestChecklist,
  Ship
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/results" element={<Results />} />
        <Route path="/dashboard" element={<DashboardShell />}>
          <Route index element={<Dashboard />} />
          <Route path="practice" element={<Practice />} />
          <Route path="assessments" element={<Assessments />} />
          <Route path="resources" element={<Resources />} />
          <Route path="profile" element={<Profile />} />
          <Route path="analyze" element={<JDAnalyzer />} />
          <Route path="history" element={<HistoryPage />} />
        </Route>
        <Route path="/prp/07-test" element={<TestChecklist />} />
        <Route path="/prp/08-ship" element={<Ship />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App

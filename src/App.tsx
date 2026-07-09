import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { AssessmentForm } from './pages/AssessmentForm';
import { ResultsDashboard } from './pages/ResultsDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/assess" element={<AssessmentForm />} />
        <Route path="/results" element={<ResultsDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

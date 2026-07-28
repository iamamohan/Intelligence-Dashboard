import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar, ToastContainer } from './components/ui';
import { LandingPage } from './pages/Landing';
import { UploadPage } from './pages/Upload';
import { DashboardPage } from './pages/Dashboard';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg-primary text-text-primary">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/report/:id" element={<DashboardPage />} />
        </Routes>
        <ToastContainer />
      </div>
    </BrowserRouter>
  );
}

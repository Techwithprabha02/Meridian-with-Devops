import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { MeridianProvider } from './context/MeridianContext.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Jobs from './pages/Jobs.jsx';
import Internships from './pages/Internships.jsx';
import JobDetails from './pages/JobDetails.jsx';
import SavedJobs from './pages/SavedJobs.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import About from './pages/About.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
      <h1 className="text-3xl font-bold text-slate-950">Page not found</h1>
      <p className="text-sm text-slate-600">
        The page you requested does not exist on Meridian.
      </p>
      <Link
        to="/"
        className="inline-block px-5 py-2.5 bg-slate-900 hover:bg-violet-700 text-white text-sm font-semibold rounded-lg transition-colors"
      >
        Return Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <MeridianProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route path="/internships" element={<Internships />} />
              <Route path="/internships/:id" element={<JobDetails />} />
              <Route path="/saved" element={<SavedJobs />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MeridianProvider>
  );
}

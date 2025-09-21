// Main App component with Bootstrap Navbar and routing

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Contact from './pages/contact/Contact';
import SoftwareDevelopment from './pages/services/SoftwareDevelopment';
import CorporateTraining from './pages/services/CorporateTraining';
import AdminLogin from './pages/login/AdminLogin';
import AdminDashboard from './pages/login/AdminDashboard';
import StudentLogin from './pages/login/StudentLogin';
import Header from './components/common/Header';
import WhatsAppFloatButton from './components/common/social';
import FAQChatbot from './components/common/FAQChatbot';
import SoftwareTrainingCourses from './pages/services/SoftwareTrainingCourses';
import Footer from './components/common/Footer';
import BackendDownPage from './components/common/BackendDownPage';
import NotFoundPage from './components/common/NotFoundPage';
import NetworkDownPage from './components/common/NetworkDownPage';
import CarrierJobsTable from './pages/carrier/CarrierJobsTable';


function AppRoutes() {
  const location = useLocation();
  const hideHeader = location.pathname.startsWith('/admin');
  const hideFooter = location.pathname.startsWith('/admin');
  const [backendDown, setBackendDown] = React.useState(false);
  const [networkDown, setNetworkDown] = React.useState(false);


  React.useEffect(() => {
    function handleOnline() { setNetworkDown(false); }
    function handleOffline() { setNetworkDown(true); }
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    if (!navigator.onLine) setNetworkDown(true);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  React.useEffect(() => {
    fetch(process.env.REACT_APP_API_URL + '/api/health', { method: 'GET' })
      .then(res => {
        if (!res.ok) throw new Error('Backend not healthy');
        setBackendDown(false);
      })
      .catch(() => setBackendDown(true));
  }, []);

  if (networkDown) return <NetworkDownPage />;
  if (backendDown) return <BackendDownPage />;

  const isNotFound = window.location.pathname && ![
    '/',
    '/about',
    '/services/software-development',
    '/services/software-training',
    '/services/corporate-training',
    '/contact',
    '/admin/login',
    '/admin/dashboard'
  ].includes(window.location.pathname);

  return (
    <>
      {!isNotFound && !hideHeader && <Header />}
      {!isNotFound && !hideHeader && <WhatsAppFloatButton />}
      {!isNotFound && !hideHeader && <FAQChatbot />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services/software-development" element={<SoftwareDevelopment />} />
        <Route path="/services/software-training" element={<SoftwareTrainingCourses />} />
        <Route path="/services/corporate-training" element={<CorporateTraining />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/carrier" element={<CarrierJobsTable />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {!isNotFound && !hideFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}


export default App;

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FindCaregiver from './pages/FindCaregiver';
import CaregiverProfile from './pages/CaregiverProfile';
import FindJobs from './pages/FindJobs';
import Apply from './pages/Apply';
import Login from './pages/Login';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <Router basename="/caregiver-ja">
      <AuthProvider>
        <DataProvider>
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/caregivers" element={<FindCaregiver />} />
            <Route path="/caregiver/:id" element={<CaregiverProfile />} />
            <Route path="/jobs" element={<FindJobs />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/login" element={<Login />} />
          </Routes>
          <Footer />
        </DataProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;

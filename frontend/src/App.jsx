import React, { useContext } from 'react';
import { AppContext } from './context/AppContext';
import Navbar from './components/Common/Navbar';
import Footer from './components/Common/Footer';
import FloatingSOS from './components/Common/FloatingSOS';
import LandingPage from './pages/LandingPage';
import ServicesPage from './pages/ServicesPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import DoctorDashboardPage from './pages/DoctorDashboardPage';
import NurseDashboardPage from './pages/NurseDashboardPage';
import BloodBankDashboardPage from './pages/BloodBankDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { currentPage, currentRole } = useContext(AppContext);

  const renderDashboard = () => {
    switch (currentRole) {
      case 'user':
        return <DashboardPage />;
      case 'doctor':
        return <DoctorDashboardPage />;
      case 'nurse':
        return <NurseDashboardPage />;
      case 'blood_bank':
        return <BloodBankDashboardPage />;
      default:
        return <LoginPage />;
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingPage />
          </motion.div>
        );
      case 'services':
        return (
          <motion.div
            key="services"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <ServicesPage />
          </motion.div>
        );
      case 'login':
        return (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <LoginPage />
          </motion.div>
        );
      case 'user-dashboard':
        return (
          <motion.div
            key="user-dashboard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="flex-grow"
          >
            {renderDashboard()}
          </motion.div>
        );
      case 'admin-dashboard':
        return (
          <motion.div
            key="admin-dashboard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <AdminDashboardPage />
          </motion.div>
        );
      default:
        return (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingPage />
          </motion.div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-light-gray text-dark">
      {/* Sticky Top Header */}
      <Navbar />

      {/* Main Page Slot */}
      <main className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      {/* Trust Footer */}
      <Footer />

      {/* Global Emergency floating trigger */}
      <FloatingSOS />
    </div>
  );
}

export default App;

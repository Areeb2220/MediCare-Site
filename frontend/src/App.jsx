import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CircleChevronUp } from 'lucide-react';

// Components
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import LoginPage from './components/LoginPage/LoginPage';
import ContactPage from './components/ContactPage/ContactPage';
import DoctorsPage from './components/DoctorsPage/DoctorsPage';
import ServicePage from './components/ServicePage/ServicePage';
import AppointmentPage from './components/AppointmentPage/AppointmentPage';

// Pages
import HomePage from './pages/HomePage/HomePage';
import DoctorDetail from './pages/DoctorDetail/DoctorDetail';
import ServiceDetailPage from './pages/ServiceDetailPage/ServiceDetailPage';

// Doctor Admin Pages
import DashboardPage from './doctor/DashboardPage/DashboardPage';
import ListPage from './doctor/ListPage/ListPage';
import EditProfilePage from './doctor/EditProfilePage/EditProfilePage';

const ScrollButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={scrollTop}
      className={`fixed right-4 bottom-6 z-50 w-11 h-11 rounded-full flex items-center justify-center 
      bg-emerald-600 text-white shadow-lg transition-all duration-300 
      ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"} 
      hover:scale-110 hover:shadow-xl`}
      title="Go to top"
    >
      <CircleChevronUp size={22} />
    </button>
  );
};

const Layout = ({ children }) => {
  const location = useLocation();
  const isDoctorAdmin = location.pathname.startsWith('/doctor-admin');

  return (
    <>
      {!isDoctorAdmin && <Navbar />}
      <div className="min-h-screen pb-20">
        {children}
      </div>
      <ScrollButton />
      {!isDoctorAdmin && <Footer />}
    </>
  );
};

export default function App() {
  useEffect(() => {
    document.body.style.overflowX = "hidden";
    document.documentElement.style.overflowX = "hidden";
    return () => {
      document.body.style.overflowX = "auto";
      document.documentElement.style.overflowX = "auto";
    };
  }, []);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/services" element={<ServicePage />} />
          <Route path="/doctor/:id" element={<DoctorDetail />} />
          <Route path="/service/:id" element={<ServiceDetailPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/appointments" element={<AppointmentPage />} />

          {/* Doctor Admin Routes */}
          <Route path="/doctor-admin/:id" element={<DashboardPage />} />
          <Route path="/doctor-admin/:id/appointments" element={<ListPage />} />
          <Route path="/doctor-admin/:id/profile/edit" element={<EditProfilePage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

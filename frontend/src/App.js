import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import FindLab from './pages/FindLab';
import Tests from './pages/Tests';
import About from './pages/About';
import Contact from './pages/Contact';
import BookTest from './pages/BookTest';
import Unauthorized from './pages/Unauthorized';
import AdminDashboard from './pages/AdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import NewPatientDashboard from './pages/NewPatientDashboard';
import NewDoctorDashboard from './pages/NewDoctorDashboard';
import NewAdminDashboard from './pages/NewAdminDashboard';
import AllServices from './pages/AllServices';
import PathologyServices from './pages/PathologyServices';
import RadiologyServices from './pages/RadiologyServices';
import CardiologyServices from './pages/CardiologyServices';
import HealthPackages from './pages/HealthPackages';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';

// Initialize AOS
AOS.init({
  duration: 800,
  easing: 'ease-in-out',
  once: true,
  mirror: false
});

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/find-lab" element={<FindLab />} />
            <Route path="/tests" element={<Tests />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/book-test" element={<BookTest />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            
            {/* Service Pages */}
            <Route path="/all-services" element={<AllServices />} />
            <Route path="/services/pathology" element={<PathologyServices />} />
            <Route path="/services/radiology" element={<RadiologyServices />} />
            <Route path="/services/cardiology" element={<CardiologyServices />} />
            <Route path="/services/packages" element={<HealthPackages />} />
            
            {/* Protected Dashboard Routes */}
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <NewAdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/doctor/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['DOCTOR']}>
                  <NewDoctorDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/patient/dashboard" 
              element={
                <ProtectedRoute allowedRoles={['PATIENT']}>
                  <NewPatientDashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

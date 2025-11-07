import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form, Nav, Alert, ProgressBar } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthService, { API } from '../services/authService';

const PatientDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showTestBookingModal, setShowTestBookingModal] = useState(false);
  const [showOrderMedicineModal, setShowOrderMedicineModal] = useState(false);
  const [showViewAppointmentModal, setShowViewAppointmentModal] = useState(false);
  const [showEditAppointmentModal, setShowEditAppointmentModal] = useState(false);
  const [showViewTestBookingModal, setShowViewTestBookingModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(true); // Start with login modal visible
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [selectedTestBooking, setSelectedTestBooking] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [medicalHistory, setMedicalHistory] = useState([]);
  const [testBookings, setTestBookings] = useState([]);
  const [contactSubmissions, setContactSubmissions] = useState([]);
  const [nextAppointment, setNextAppointment] = useState(null);
  const [recentResults, setRecentResults] = useState([]);
  const [stats, setStats] = useState({
    upcomingAppointments: 0,
    completedTests: 0,
    pendingResults: 0,
    healthScore: 85
  });
  
  // Form states for modals
  const [appointmentForm, setAppointmentForm] = useState({
    doctorSpecialty: '',
    appointmentType: '',
    preferredDate: '',
    preferredTime: '',
    reasonForVisit: ''
  });
  
  const [testBookingForm, setTestBookingForm] = useState({
    testName: '',
    testCategory: '',
    preferredDate: '',
    preferredTime: '',
    collectionType: 'LAB_VISIT',
    homeAddress: '',
    specialInstructions: ''
  });
  
  const [medicineOrderForm, setMedicineOrderForm] = useState({
    prescriptionFile: null,
    deliveryAddress: '',
    phoneNumber: '',
    urgency: 'NORMAL',
    notes: ''
  });
  
  const [profileForm, setProfileForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '',
    bloodGroup: '',
    gender: '',
    address: '',
    emergencyContact: ''
  });
  
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadPatientData();
    
    // Debug: Show authentication status
    setTimeout(() => {
      const user = AuthService.getCurrentUser();
      const token = AuthService.getToken();
      console.log('=== AUTHENTICATION DEBUG ===');
      console.log('User from localStorage:', user);
      console.log('Token from localStorage:', token ? 'Present' : 'Missing');
      console.log('isAuthenticated state:', isAuthenticated);
      console.log('showLoginModal state:', showLoginModal);
      console.log('========================');
    }, 1000);
  }, []);

  const loadPatientData = async () => {
    try {
      // Get current user info
      const user = AuthService.getCurrentUser();
      const token = AuthService.getToken();
      
      console.log('Debug: User:', user);
      console.log('Debug: Token:', token ? 'Present' : 'Missing');
      
      if (user && token && AuthService.isLoggedIn()) {
        console.log('Debug: User is authenticated');
        setCurrentUser(user);
        setIsAuthenticated(true);
        setShowLoginModal(false);
        
        // Initialize profile form with user data
        setProfileForm({
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          email: user.email || '',
          phoneNumber: user.phoneNumber || '',
          dateOfBirth: user.dateOfBirth || '',
          bloodGroup: user.bloodGroup || '',
          gender: user.gender || '',
          address: user.address || '',
          emergencyContact: user.emergencyContact || ''
        });
      } else {
        // User not authenticated - show login modal
        console.log('Debug: User is NOT authenticated, showing login modal');
        setIsAuthenticated(false);
        setShowLoginModal(true);
        setCurrentUser({ firstName: 'Guest', lastName: 'User' });
      }

      // Load real data only if user is authenticated
      if (user && token && AuthService.isLoggedIn()) {
        try {
          // Fetch real appointments only
          const appointmentsResponse = await API.get(`/api/patient/${user.id}/appointments`);
          
          // Set only real appointments data (empty array if none)
          setAppointments(appointmentsResponse.data || []);

          // Fetch real test bookings only
          const bookingsResponse = await API.get('/api/test-bookings/my-bookings');
          
          // Set only real test bookings data (empty array if none)
          setTestBookings(bookingsResponse.data || []);

          // Fetch real contact submissions only
          const contactResponse = await API.get(`/api/contact/my-submissions?email=${user.email}`);
          setContactSubmissions(contactResponse.data || []);
        } catch (error) {
          console.error('Error loading user data:', error);
          // Set empty arrays if API calls fail - NO MOCK DATA
          setAppointments([]);
          setTestBookings([]);
          setContactSubmissions([]);
        }
      } else {
        // If user is not authenticated, set empty arrays - NO MOCK DATA
        setAppointments([]);
        setTestBookings([]);
        setContactSubmissions([]);
      }

      // Set empty arrays for test results and medical history - NO MOCK DATA
      setTestResults([]);
      setMedicalHistory([]);

      // Calculate and set stats based on current appointments and test bookings only
      setTimeout(() => {
        const today = new Date();
        const upcomingAppointments = appointments.filter(apt => new Date(apt.date) > today).length;
        const completedTests = testBookings.filter(booking => booking.status === 'COMPLETED').length;
        const pendingResults = testBookings.filter(booking => booking.status === 'PENDING').length;

        setStats({
          upcomingAppointments,
          completedTests,
          pendingResults,
          healthScore: 85
        });

        // Set next appointment from real data only
        const upcoming = appointments
          .filter(apt => new Date(apt.date) > today)
          .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
        setNextAppointment(upcoming || null);
        
        // Set recent results - empty for now as we have no real test result data
        setRecentResults([]);
      }, 100);
    } catch (error) {
      console.error('Error loading patient data:', error);
    }
  };

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await AuthService.login(loginForm);
      if (response.token) {
        setMessage({ type: 'success', text: 'Login successful!' });
        
        // Immediately set authentication state after successful login
        setCurrentUser(response);
        setIsAuthenticated(true);
        setShowLoginModal(false);
        
        // Initialize profile form with user data
        setProfileForm({
          firstName: response.firstName || '',
          lastName: response.lastName || '',
          email: response.email || '',
          phoneNumber: response.phoneNumber || '',
          dateOfBirth: response.dateOfBirth || '',
          bloodGroup: response.bloodGroup || '',
          gender: response.gender || '',
          address: response.address || '',
          emergencyContact: response.emergencyContact || ''
        });
        
        // Then reload patient data
        await loadPatientData();
      }
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Login failed. Please check your credentials.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    AuthService.logout();
    setIsAuthenticated(false);
    setCurrentUser({ firstName: 'Guest', lastName: 'User' });
    setShowLoginModal(true);
    // Clear all data
    setAppointments([]);
    setTestBookings([]);
    setTestResults([]);
    setMedicalHistory([]);
    setContactSubmissions([]);
    setNextAppointment(null);
    setRecentResults([]);
    setStats({
      upcomingAppointments: 0,
      completedTests: 0,
      pendingResults: 0,
      healthScore: 85
    });
  };

  // Helper functions to show modals
  const showBookingModalWithAuth = () => {
    console.log('Debug: Opening booking modal');
    setMessage({ type: '', text: '' }); // Clear any previous messages
    setShowBookingModal(true);
  };

  const showTestBookingModalWithAuth = () => {
    console.log('Debug: Opening test booking modal');
    setMessage({ type: '', text: '' }); // Clear any previous messages
    setShowTestBookingModal(true);
  };

  // Handle appointment form changes
  const handleAppointmentChange = (e) => {
    const { name, value } = e.target;
    setAppointmentForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle test booking form changes
  const handleTestBookingChange = (e) => {
    const { name, value } = e.target;
    setTestBookingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle medicine order form changes
  const handleMedicineOrderChange = (e) => {
    const { name, value, type, files } = e.target;
    setMedicineOrderForm(prev => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value
    }));
  };

  // Handle profile form changes
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Book appointment
  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const user = AuthService.getCurrentUser();
      
      // Create appointment date from preferred date and time
      const appointmentDateTime = `${appointmentForm.preferredDate}T${appointmentForm.preferredTime}:00`;
      
      const appointmentData = {
        patient: { id: user?.id || 1 }, // Use logged in user ID or default to 1
        doctor: { id: 1 }, // For now, assign to a default doctor - you can enhance this later
        appointmentDate: appointmentDateTime,
        status: 'SCHEDULED',
        appointmentType: appointmentForm.appointmentType,
        symptoms: appointmentForm.reasonForVisit,
        notes: `Preferred specialty: ${appointmentForm.doctorSpecialty}`
      };

      const response = await API.post('/api/appointments', appointmentData);

      if (response.status === 200 || response.status === 201) {
        setMessage({ type: 'success', text: 'Appointment booked successfully!' });
        
        // Add the new appointment to the local state immediately for better UX
        const newAppointment = {
          id: response.data.id || Date.now(),
          doctorName: appointmentForm.doctorSpecialty === 'Cardiology' ? 'Dr. Sarah Johnson' : 
                     appointmentForm.doctorSpecialty === 'General Medicine' ? 'Dr. Rajesh Kumar' : 
                     'Dr. ' + appointmentForm.doctorSpecialty,
          specialty: appointmentForm.doctorSpecialty,
          date: appointmentForm.preferredDate,
          time: appointmentForm.preferredTime,
          status: 'CONFIRMED',
          type: appointmentForm.appointmentType,
          center: 'DiagnoCare Medical Center',
          address: '123 Healthcare Plaza',
          phone: '+91-9876543210'
        };
        
        // Add to appointments array immediately
        setAppointments(prev => [...prev, newAppointment]);
        
        setAppointmentForm({
          doctorSpecialty: '',
          appointmentType: '',
          preferredDate: '',
          preferredTime: '',
          reasonForVisit: ''
        });
        
        // Close modal and reload data
        setTimeout(() => {
          setShowBookingModal(false);
          setMessage({ type: '', text: '' });
          // Also reload from server to get latest data
          loadPatientData();
        }, 2000);
      }

    } catch (error) {
      console.error('Error booking appointment:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to book appointment. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Book test
  const handleBookTest = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const user = AuthService.getCurrentUser();

      const testBookingData = {
        testName: testBookingForm.testName,
        testCategory: testBookingForm.testCategory,
        appointmentDate: testBookingForm.preferredDate,
        appointmentTime: testBookingForm.preferredTime,
        collectionType: testBookingForm.collectionType,
        homeAddress: testBookingForm.homeAddress,
        specialInstructions: testBookingForm.specialInstructions,
        patientEmail: user?.email || 'guest@example.com',
        patientName: user ? `${user.firstName} ${user.lastName}` : 'Guest User',
        patientPhone: user?.phoneNumber || '',
        patientAge: user ? (calculateAge(user.dateOfBirth) || 25) : 25,
        patientGender: user?.gender || 'MALE'
      };

      const response = await API.post('/api/test-bookings', testBookingData);

      if (response.status === 200 || response.status === 201) {
        setMessage({ type: 'success', text: 'Test booked successfully!' });
        
        // Add the new test booking to the local state immediately for better UX
        const newTestBooking = {
          id: response.data.id || Date.now(),
          bookingReference: response.data.bookingReference || `TB${Date.now().toString().slice(-6)}`,
          testName: testBookingForm.testName,
          category: testBookingForm.testCategory,
          createdAt: new Date().toISOString(),
          appointmentDate: testBookingForm.preferredDate ? new Date(testBookingForm.preferredDate).toISOString() : null,
          status: 'CONFIRMED',
          totalAmount: getTestPrice(testBookingForm.testName)
        };
        
        // Add to test bookings array immediately
        setTestBookings(prev => [...prev, newTestBooking]);
        
        setTestBookingForm({
          testName: '',
          testCategory: '',
          preferredDate: '',
          preferredTime: '',
          collectionType: 'LAB_VISIT',
          homeAddress: '',
          specialInstructions: ''
        });
        
        // Close modal and reload data
        setTimeout(() => {
          setShowTestBookingModal(false);
          setMessage({ type: '', text: '' });
          // Also reload from server to get latest data
          loadPatientData();
        }, 2000);
      }

    } catch (error) {
      console.error('Error booking test:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to book test. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to calculate age
  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return null;
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Helper function to get test price
  const getTestPrice = (testName) => {
    const testPrices = {
      'Complete Blood Count': 500,
      'Lipid Profile': 800,
      'Liver Function Test': 600,
      'Kidney Function Test': 700,
      'Thyroid Function Test': 900,
      'Blood Sugar Test': 300,
      'Urine Analysis': 250,
      'ECG': 400,
      'Chest X-Ray': 350,
      'Ultrasound': 1200
    };
    return testPrices[testName] || 500;
  };

  // Order Medicine
  const handleOrderMedicine = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const user = AuthService.getCurrentUser();
      if (!user) {
        setMessage({ type: 'error', text: 'Please login to order medicine' });
        return;
      }

      // In a real application, this would upload the prescription and create a medicine order
      // For demo purposes, we'll just show a success message
      
      setMessage({ type: 'success', text: 'Medicine order request submitted successfully! You will receive a call from our pharmacy team shortly.' });
      setMedicineOrderForm({
        prescriptionFile: null,
        deliveryAddress: '',
        phoneNumber: '',
        urgency: 'NORMAL',
        notes: ''
      });
      
      // Reset form and close modal
      setTimeout(() => {
        setShowOrderMedicineModal(false);
        setMessage({ type: '', text: '' });
      }, 3000);

    } catch (error) {
      console.error('Error ordering medicine:', error);
      setMessage({ 
        type: 'error', 
        text: 'Failed to submit medicine order. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Update profile
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const user = AuthService.getCurrentUser();
      if (!user) {
        setMessage({ type: 'error', text: 'Please login to update profile' });
        return;
      }

      const profileData = {
        firstName: profileForm.firstName,
        lastName: profileForm.lastName,
        email: profileForm.email,
        phoneNumber: profileForm.phoneNumber,
        dateOfBirth: profileForm.dateOfBirth,
        gender: profileForm.gender.toUpperCase(),
        address: profileForm.address,
        // Additional fields that might be in the user profile
        bloodGroup: profileForm.bloodGroup,
        emergencyContact: profileForm.emergencyContact
      };

      const response = await axios.put(`http://localhost:8080/api/users/profile/${user.id}`, profileData, {
        headers: {
          'Authorization': `Bearer ${AuthService.getToken()}`,
          'Content-Type': 'application/json'
        }
      });

      // Update local user data
      const updatedUser = { ...user, ...profileData };
      AuthService.setCurrentUser(updatedUser);
      setCurrentUser(updatedUser);

      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      
      setTimeout(() => {
        setShowProfileModal(false);
        setMessage({ type: '', text: '' });
      }, 2000);

    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to update profile. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Appointment action handlers
  const handleViewAppointment = (appointment) => {
    setSelectedAppointment(appointment);
    setShowViewAppointmentModal(true);
  };

  const handleEditAppointment = (appointment) => {
    setSelectedAppointment(appointment);
    setAppointmentForm({
      doctorSpecialty: appointment.specialty,
      appointmentType: appointment.type,
      preferredDate: appointment.date,
      preferredTime: appointment.time,
      reasonForVisit: appointment.reasonForVisit || ''
    });
    setShowEditAppointmentModal(true);
  };

  const handleCancelAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      setIsLoading(true);
      const user = AuthService.getCurrentUser();
      
      await axios.put(
        `http://localhost:8080/api/patient/appointments/${appointmentId}/cancel?reason=Patient+cancelled`, 
        {}, 
        {
          headers: {
            'Authorization': `Bearer ${AuthService.getToken()}`
          }
        }
      );

      // Update appointments list
      setAppointments(prev => prev.filter(app => app.id !== appointmentId));
      setMessage({ type: 'success', text: 'Appointment cancelled successfully!' });
      
      setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);

    } catch (error) {
      console.error('Error cancelling appointment:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to cancel appointment. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Test booking action handlers
  const handleViewTestBooking = (testBooking) => {
    setSelectedTestBooking(testBooking);
    setShowViewTestBookingModal(true);
  };

  const handleCancelTestBooking = async (testBookingId) => {
    if (!window.confirm('Are you sure you want to cancel this test booking?')) {
      return;
    }

    try {
      setIsLoading(true);
      const user = AuthService.getCurrentUser();
      
      await axios.put(
        `http://localhost:8080/api/test-bookings/${testBookingId}/cancel?reason=Patient+cancelled`, 
        {},
        {
          headers: {
            'Authorization': `Bearer ${AuthService.getToken()}`
          }
        }
      );

      // Update test bookings list to show cancelled status instead of removing
      setTestBookings(prev => prev.map(booking => 
        booking.id === testBookingId 
          ? { ...booking, status: 'CANCELLED' } 
          : booking
      ));
      setMessage({ type: 'success', text: 'Test booking cancelled successfully!' });
      
      setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);

    } catch (error) {
      console.error('Error cancelling test booking:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to cancel test booking. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateAppointment = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const user = AuthService.getCurrentUser();
      if (!user) {
        setMessage({ type: 'error', text: 'Please login to update appointment' });
        return;
      }

      // Create appointment object matching the backend entity structure
      const appointmentData = {
        id: selectedAppointment.id,
        appointmentDate: new Date(appointmentForm.preferredDate + 'T' + convertTimeToDateTime(appointmentForm.preferredTime)),
        appointmentType: appointmentForm.appointmentType,
        reasonForVisit: appointmentForm.reasonForVisit,
        status: selectedAppointment.status,
        doctorSpecialty: appointmentForm.doctorSpecialty,
        patient: { id: user.id },
        doctor: selectedAppointment.doctor || { id: 1 } // Use existing doctor or default
      };

      const response = await axios.put(
        `http://localhost:8080/api/appointments/${selectedAppointment.id}`, 
        appointmentData, 
        {
          headers: {
            'Authorization': `Bearer ${AuthService.getToken()}`,
            'Content-Type': 'application/json'
          }
        }
      );

      // Update appointments list
      setAppointments(prev => prev.map(app => 
        app.id === selectedAppointment.id ? response.data : app
      ));
      
      setMessage({ type: 'success', text: 'Appointment updated successfully!' });
      
      setTimeout(() => {
        setShowEditAppointmentModal(false);
        setSelectedAppointment(null);
        setMessage({ type: '', text: '' });
        setAppointmentForm({
          doctorSpecialty: '',
          appointmentType: '',
          preferredDate: '',
          preferredTime: '',
          reasonForVisit: ''
        });
      }, 2000);

    } catch (error) {
      console.error('Error updating appointment:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to update appointment. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to convert time string to datetime format
  const convertTimeToDateTime = (timeString) => {
    const timeMap = {
      '9:00 AM': '09:00:00',
      '10:00 AM': '10:00:00',
      '11:00 AM': '11:00:00',
      '12:00 PM': '12:00:00',
      '2:00 PM': '14:00:00',
      '3:00 PM': '15:00:00',
      '4:00 PM': '16:00:00',
      '5:00 PM': '17:00:00'
    };
    return timeMap[timeString] || '09:00:00';
  };

  // Download Reports functionality
  const handleDownloadReports = async () => {
    try {
      setIsLoading(true);
      const user = AuthService.getCurrentUser();
      
      if (!user) {
        setMessage({ type: 'error', text: 'Please login to download reports' });
        return;
      }

      // Filter available reports from test results
      const availableReports = testResults.filter(result => result.status === 'READY' && result.downloadUrl);
      
      if (availableReports.length === 0) {
        setMessage({ type: 'warning', text: 'No reports available for download' });
        setActiveTab('results'); // Navigate to test results tab
        return;
      }

      // For demo purposes, we'll create a downloadable PDF report
      const reportContent = `
PATIENT HEALTH REPORT
===================
Patient: ${user.firstName} ${user.lastName}
Email: ${user.email}
Date: ${new Date().toLocaleDateString()}

TEST RESULTS:
${availableReports.map(result => `
- ${result.testName} (${new Date(result.date).toLocaleDateString()})
  Status: ${result.status}
  Result: ${result.result}
`).join('')}

This is a sample report. In a real system, this would be generated from actual medical data.
      `;

      // Create and download the report
      const blob = new Blob([reportContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Health_Report_${user.firstName}_${new Date().toISOString().split('T')[0]}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setMessage({ type: 'success', text: 'Reports downloaded successfully!' });
      
      setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 3000);

    } catch (error) {
      console.error('Error downloading reports:', error);
      setMessage({ 
        type: 'error', 
        text: 'Failed to download reports. Please try again.' 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: { delay: index * 0.1, duration: 0.5 }
    })
  };

  const StatCard = ({ title, value, icon, color, index, suffix = '' }) => (
    <motion.div
      custom={index}
      initial="hidden"
      animate="visible"
      variants={cardVariants}
    >
      <Card className="border-0 shadow-sm h-100">
        <Card.Body className="d-flex align-items-center">
          <div className={`rounded-circle me-3 d-flex align-items-center justify-content-center bg-${color} text-white`}
               style={{ width: '50px', height: '50px' }}>
            <i className={`fas ${icon}`}></i>
          </div>
          <div>
            <h3 className="mb-0 fw-bold">{value}{suffix}</h3>
            <p className="text-muted mb-0">{title}</p>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  );

  const OverviewTab = () => {
    const getGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) return 'Good Morning';
      if (hour < 17) return 'Good Afternoon';
      return 'Good Evening';
    };

    return (
      <div>
        {/* Personalized Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <Card className="border-0 shadow-sm bg-gradient" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}>
            <Card.Body className="text-white p-4">
              <h2 className="fw-bold mb-2">
                {getGreeting()}, {currentUser?.firstName || 'Patient'}! 👋
              </h2>
              <p className="mb-0 opacity-90">
                Welcome to your health dashboard. Here's an overview of your appointments and health status.
              </p>
            </Card.Body>
          </Card>
        </motion.div>

        {/* Quick Actions Section */}
        <Row className="mb-4">
          <Col>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-0 shadow-sm">
                <Card.Body>
                  <h4 className="mb-4">Quick Actions</h4>
                  <Row>
                    <Col md={6} className="mb-3">
                      <Button
                        variant="outline-primary"
                        className="w-100 p-3 text-start"
                        style={{ height: '80px' }}
                        onClick={() => showBookingModalWithAuth()}
                      >
                        <div className="d-flex align-items-center">
                          <i className="fas fa-calendar-plus fa-2x text-primary me-3"></i>
                          <div>
                            <div className="fw-bold">Book Appointment</div>
                            <small className="text-muted">Schedule a consultation</small>
                          </div>
                        </div>
                      </Button>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Button
                        variant="outline-success"
                        className="w-100 p-3 text-start"
                        style={{ height: '80px' }}
                        onClick={handleDownloadReports}
                      >
                        <div className="d-flex align-items-center">
                          <i className="fas fa-download fa-2x text-success me-3"></i>
                          <div>
                            <div className="fw-bold">Download Reports</div>
                            <small className="text-muted">Get your test results</small>
                          </div>
                        </div>
                      </Button>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Button
                        variant="outline-info"
                        className="w-100 p-3 text-start"
                        style={{ height: '80px' }}
                        onClick={() => setShowProfileModal(true)}
                      >
                        <div className="d-flex align-items-center">
                          <i className="fas fa-user-edit fa-2x text-info me-3"></i>
                          <div>
                            <div className="fw-bold">Update Profile</div>
                            <small className="text-muted">Manage your information</small>
                          </div>
                        </div>
                      </Button>
                    </Col>
                    <Col md={6} className="mb-3">
                      <Button
                        variant="outline-warning"
                        className="w-100 p-3 text-start"
                        style={{ height: '80px' }}
                        onClick={() => setShowOrderMedicineModal(true)}
                      >
                        <div className="d-flex align-items-center">
                          <i className="fas fa-pills fa-2x text-warning me-3"></i>
                          <div>
                            <div className="fw-bold">Order Medicine</div>
                            <small className="text-muted">Online pharmacy</small>
                          </div>
                        </div>
                      </Button>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Primary Action Button - Book a New Test */}
        <Row className="mb-4">
          <Col>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-0 shadow-lg">
                <Card.Body className="text-center p-4">
                  <Button 
                    size="lg" 
                    className="btn-primary-custom px-5 py-3 rounded-pill"
                    style={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: 'none',
                      fontSize: '1.2rem',
                      boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)'
                    }}
                    onClick={() => showTestBookingModalWithAuth()}
                  >
                    <i className="fas fa-plus-circle me-3"></i>
                    Book a New Test
                  </Button>
                  <p className="text-muted mt-3 mb-0">
                    Schedule lab tests, imaging, or specialist consultations
                  </p>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>

        <Row className="mb-4">
          {/* Upcoming Appointment Card */}
          <Col lg={8}>
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-0 shadow-sm h-100">
                <Card.Header className="bg-success text-white">
                  <h5 className="mb-0">
                    <i className="fas fa-calendar-check me-2"></i>
                    Next Appointment
                  </h5>
                </Card.Header>
                <Card.Body>
                  {nextAppointment ? (
                    <div>
                      <Row>
                        <Col md={8}>
                          <div className="mb-3">
                            <h4 className="text-primary fw-bold">{nextAppointment.doctorName}</h4>
                            <p className="text-muted mb-1">{nextAppointment.specialty}</p>
                            <p className="mb-2">
                              <i className="fas fa-calendar text-primary me-2"></i>
                              <strong>{new Date(nextAppointment.date).toLocaleDateString('en-US', { 
                                weekday: 'long', 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}</strong>
                            </p>
                            <p className="mb-2">
                              <i className="fas fa-clock text-primary me-2"></i>
                              <strong>{nextAppointment.time}</strong>
                            </p>
                            <div className="mb-3">
                              <p className="mb-1">
                                <i className="fas fa-hospital text-primary me-2"></i>
                                <strong>{nextAppointment.center}</strong>
                              </p>
                              <p className="text-muted small mb-1">{nextAppointment.address}</p>
                              <p className="text-muted small">
                                <i className="fas fa-phone me-1"></i>
                                {nextAppointment.phone}
                              </p>
                            </div>
                          </div>
                        </Col>
                        <Col md={4} className="text-center">
                          <div className="bg-light rounded p-3 mb-3">
                            <i className="fas fa-user-md text-primary" style={{fontSize: '3rem'}}></i>
                          </div>
                          <Badge bg="success" className="mb-2">{nextAppointment.status}</Badge>
                        </Col>
                      </Row>
                      <div className="d-flex gap-2 flex-wrap">
                        <Button variant="primary" size="sm">
                          <i className="fas fa-directions me-2"></i>
                          Get Directions
                        </Button>
                        <Button variant="outline-warning" size="sm">
                          <i className="fas fa-edit me-2"></i>
                          Reschedule
                        </Button>
                        <Button variant="outline-danger" size="sm">
                          <i className="fas fa-times me-2"></i>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <i className="fas fa-calendar-plus text-muted" style={{fontSize: '3rem'}}></i>
                      <h5 className="text-muted mt-3">No upcoming appointments</h5>
                      <p className="text-muted">Book your next appointment to stay on top of your health</p>
                      <Button variant="primary" onClick={() => showBookingModalWithAuth()}>
                        Book Appointment
                      </Button>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </motion.div>
          </Col>

          {/* Recent Results Notification */}
          <Col lg={4}>
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="border-0 shadow-sm h-100">
                <Card.Header className="bg-info text-white">
                  <h6 className="mb-0">
                    <i className="fas fa-bell me-2"></i>
                    Recent Results
                    {recentResults.length > 0 && (
                      <Badge bg="warning" className="ms-2">{recentResults.length} New</Badge>
                    )}
                  </h6>
                </Card.Header>
                <Card.Body>
                  {recentResults.length > 0 ? (
                    <div>
                      {recentResults.map(result => (
                        <div key={result.id} className="mb-3 p-3 bg-light rounded border-start border-3 border-info">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <h6 className="mb-1 text-success">
                                <i className="fas fa-check-circle me-2"></i>
                                Your {result.testName} report is ready
                              </h6>
                              <p className="text-muted small mb-2">
                                Completed on {new Date(result.date).toLocaleDateString()}
                              </p>
                            </div>
                            <Badge bg="success">Ready</Badge>
                          </div>
                          <Button variant="outline-primary" size="sm" className="w-100">
                            <i className="fas fa-eye me-2"></i>
                            View Report
                          </Button>
                        </div>
                      ))}
                      <Button variant="link" className="p-0 text-decoration-none">
                        View all results →
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-3">
                      <i className="fas fa-clipboard-list text-muted" style={{fontSize: '2rem'}}></i>
                      <p className="text-muted mt-2 mb-0">No new results available</p>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Quick Health Stats */}
        <Row className="mb-4">
          <Col md={3} className="mb-3">
            <StatCard title="Upcoming Appointments" value={stats.upcomingAppointments} icon="fa-calendar-check" color="primary" index={0} />
          </Col>
          <Col md={3} className="mb-3">
            <StatCard title="Completed Tests" value={stats.completedTests} icon="fa-check-circle" color="success" index={1} />
          </Col>
          <Col md={3} className="mb-3">
            <StatCard title="Pending Results" value={stats.pendingResults} icon="fa-clock" color="warning" index={2} />
          </Col>
          <Col md={3} className="mb-3">
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <div className="d-flex align-items-center mb-2">
                  <div className="bg-info rounded-circle me-3 d-flex align-items-center justify-content-center text-white"
                       style={{ width: '50px', height: '50px' }}>
                    <i className="fas fa-heartbeat"></i>
                  </div>
                  <div>
                    <h3 className="mb-0 fw-bold">{stats.healthScore}%</h3>
                    <p className="text-muted mb-0">Health Score</p>
                  </div>
                </div>
                <ProgressBar 
                  now={stats.healthScore} 
                  variant="info" 
                  style={{ height: '8px' }}
                />
                <small className="text-muted">Based on recent test results</small>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Quick Actions & Health Tips */}
        <Row>
          <Col lg={6}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Quick Actions</h5>
              </Card.Header>
              <Card.Body>
                <Row>
                  <Col md={6} className="mb-2">
                    <Button variant="outline-primary" className="w-100" onClick={() => showBookingModalWithAuth()}>
                      <i className="fas fa-calendar-plus me-2"></i>
                      Book Appointment
                    </Button>
                  </Col>
                  <Col md={6} className="mb-2">
                    <Button variant="outline-success" className="w-100">
                      <i className="fas fa-download me-2"></i>
                      Download Reports
                    </Button>
                  </Col>
                  <Col md={6} className="mb-2">
                    <Button variant="outline-info" className="w-100" onClick={() => setShowProfileModal(true)}>
                      <i className="fas fa-user-edit me-2"></i>
                      Update Profile
                    </Button>
                  </Col>
                  <Col md={6} className="mb-2">
                    <Button variant="outline-warning" className="w-100">
                      <i className="fas fa-prescription-bottle me-2"></i>
                      Order Medicine
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={6}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Health Reminders</h5>
              </Card.Header>
              <Card.Body>
                <div className="d-flex align-items-center mb-3 p-2 bg-light rounded">
                  <i className="fas fa-pills text-primary me-3"></i>
                  <div>
                    <h6 className="mb-0">Take Medicine</h6>
                    <small className="text-muted">Amlodipine - 9:00 AM daily</small>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-3 p-2 bg-light rounded">
                  <i className="fas fa-walking text-success me-3"></i>
                  <div>
                    <h6 className="mb-0">Daily Exercise</h6>
                    <small className="text-muted">30 minutes walking recommended</small>
                  </div>
                </div>
                <div className="d-flex align-items-center p-2 bg-light rounded">
                  <i className="fas fa-calendar-check text-warning me-3"></i>
                  <div>
                    <h6 className="mb-0">Next Checkup</h6>
                    <small className="text-muted">Due in 2 weeks</small>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    );
  };

  const AppointmentsTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">My Appointments</h5>
        <Button variant="primary" onClick={() => showBookingModalWithAuth()}>
          <i className="fas fa-plus me-2"></i>
          Book Appointment
        </Button>
      </Card.Header>
      <Card.Body>
        {appointments.length === 0 ? (
          <div className="text-center py-4">
            <i className="fas fa-calendar-alt fa-3x text-muted mb-3"></i>
            <h5 className="text-muted">No appointments yet</h5>
            <p className="text-muted">Your appointment history will appear here</p>
            <Button variant="primary" onClick={() => showBookingModalWithAuth()}>
              <i className="fas fa-plus me-2"></i>
              Book Your First Appointment
            </Button>
          </div>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Specialty</th>
                <th>Date</th>
                <th>Time</th>
                <th>Type</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment, index) => (
                <tr key={appointment.id || index}>
                  <td className="fw-bold">{appointment.doctorName || 'N/A'}</td>
                  <td>{appointment.specialty || 'N/A'}</td>
                  <td>{appointment.date ? new Date(appointment.date).toLocaleDateString() : 'N/A'}</td>
                  <td>{appointment.time || 'N/A'}</td>
                  <td>{appointment.type || 'N/A'}</td>
                  <td>
                    <Badge bg={appointment.status === 'CONFIRMED' ? 'success' : 'warning'}>
                      {appointment.status || 'PENDING'}
                    </Badge>
                  </td>
                  <td>
                    <Button 
                      variant="outline-primary" 
                      size="sm" 
                      className="me-1"
                      onClick={() => handleViewAppointment(appointment)}
                      title="View Details"
                    >
                      <i className="fas fa-eye"></i>
                    </Button>
                    <Button 
                      variant="outline-success" 
                      size="sm" 
                      className="me-1"
                      onClick={() => handleEditAppointment(appointment)}
                      title="Edit Appointment"
                    >
                      <i className="fas fa-edit"></i>
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={() => handleCancelAppointment(appointment.id)}
                      title="Cancel Appointment"
                    >
                      <i className="fas fa-times"></i>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );

  const TestResultsTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white">
        <h5 className="mb-0">My Test Results</h5>
      </Card.Header>
      <Card.Body>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Test Name</th>
              <th>Date</th>
              <th>Status</th>
              <th>Result</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {testResults.map((result, index) => (
              <tr key={index}>
                <td className="fw-bold">{result.testName}</td>
                <td>{new Date(result.date).toLocaleDateString()}</td>
                <td>
                  <Badge bg={result.status === 'COMPLETED' ? 'success' : 'warning'}>
                    {result.status}
                  </Badge>
                </td>
                <td>
                  {result.status === 'COMPLETED' ? (
                    <span className={`fw-bold ${result.result === 'Normal' || result.result === 'Clear' ? 'text-success' : 'text-warning'}`}>
                      {result.result}
                    </span>
                  ) : (
                    <span className="text-muted">{result.result}</span>
                  )}
                </td>
                <td>
                  {result.downloadUrl ? (
                    <>
                      <Button variant="outline-primary" size="sm" className="me-1">
                        <i className="fas fa-download"></i>
                      </Button>
                      <Button variant="outline-success" size="sm" className="me-1">
                        <i className="fas fa-share"></i>
                      </Button>
                      <Button variant="outline-info" size="sm">
                        <i className="fas fa-eye"></i>
                      </Button>
                    </>
                  ) : (
                    <span className="text-muted">Pending</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );

  const MedicalHistoryTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white">
        <h5 className="mb-0">Medical History</h5>
      </Card.Header>
      <Card.Body>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Date</th>
              <th>Doctor</th>
              <th>Diagnosis</th>
              <th>Prescription</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {medicalHistory.map((record, index) => (
              <tr key={index}>
                <td>{new Date(record.date).toLocaleDateString()}</td>
                <td className="fw-bold">{record.doctor}</td>
                <td>
                  <Badge bg="info">{record.diagnosis}</Badge>
                </td>
                <td>{record.prescription}</td>
                <td>{record.notes}</td>
                <td>
                  <Button variant="outline-primary" size="sm" className="me-1">
                    <i className="fas fa-eye"></i>
                  </Button>
                  <Button variant="outline-success" size="sm">
                    <i className="fas fa-download"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );

  const TestBookingsTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">My Test Bookings</h5>
          <Badge bg="primary">{testBookings.length} Total</Badge>
        </div>
      </Card.Header>
      <Card.Body>
        {testBookings.length === 0 ? (
          <div className="text-center py-4">
            <i className="fas fa-flask fa-3x text-muted mb-3"></i>
            <h5 className="text-muted">No test bookings yet</h5>
            <p className="text-muted">Your test booking history will appear here</p>
          </div>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Test Name</th>
                <th>Category</th>
                <th>Booking Date</th>
                <th>Appointment Date</th>
                <th>Status</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {testBookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="fw-bold">{booking.bookingReference}</td>
                  <td>{booking.testName}</td>
                  <td>
                    <Badge bg="secondary">{booking.category}</Badge>
                  </td>
                  <td>{new Date(booking.createdAt).toLocaleDateString()}</td>
                  <td>
                    {booking.appointmentDate ? 
                      new Date(booking.appointmentDate).toLocaleDateString() : 
                      'Not scheduled'
                    }
                  </td>
                  <td>
                    <Badge bg={
                      booking.status === 'CONFIRMED' ? 'success' : 
                      booking.status === 'PENDING' ? 'warning' : 
                      booking.status === 'COMPLETED' ? 'primary' : 
                      booking.status === 'CANCELLED' ? 'danger' : 'secondary'
                    }>
                      {booking.status}
                    </Badge>
                  </td>
                  <td>₹{booking.totalAmount}</td>
                  <td>
                    <Button 
                      variant="outline-primary" 
                      size="sm" 
                      className="me-1"
                      onClick={() => handleViewTestBooking(booking)}
                      title="View Details"
                    >
                      <i className="fas fa-eye"></i>
                    </Button>
                    {booking.status === 'PENDING' && (
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={() => handleCancelTestBooking(booking.id)}
                        title="Cancel Booking"
                      >
                        <i className="fas fa-times"></i>
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );

  const ContactHistoryTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Contact History</h5>
          <Badge bg="info">{contactSubmissions.length} Total</Badge>
        </div>
      </Card.Header>
      <Card.Body>
        {contactSubmissions.length === 0 ? (
          <div className="text-center py-4">
            <i className="fas fa-envelope fa-3x text-muted mb-3"></i>
            <h5 className="text-muted">No contact submissions yet</h5>
            <p className="text-muted">Your contact history will appear here</p>
          </div>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>Date</th>
                <th>Subject</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Response</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contactSubmissions.map((submission) => (
                <tr key={submission.id}>
                  <td>{new Date(submission.createdAt).toLocaleDateString()}</td>
                  <td className="fw-bold">{submission.subject}</td>
                  <td>
                    <Badge bg={
                      submission.priority === 'URGENT' ? 'danger' : 
                      submission.priority === 'HIGH' ? 'warning' : 
                      submission.priority === 'MEDIUM' ? 'info' : 'secondary'
                    }>
                      {submission.priority}
                    </Badge>
                  </td>
                  <td>
                    <Badge bg={
                      submission.status === 'RESPONDED' ? 'success' : 
                      submission.status === 'IN_PROGRESS' ? 'warning' : 
                      submission.status === 'NEW' ? 'primary' : 'secondary'
                    }>
                      {submission.status}
                    </Badge>
                  </td>
                  <td>
                    {submission.response ? (
                      <span className="text-success">
                        <i className="fas fa-check-circle me-1"></i>
                        Responded
                      </span>
                    ) : (
                      <span className="text-muted">Pending</span>
                    )}
                  </td>
                  <td>
                    <Button variant="outline-primary" size="sm">
                      <i className="fas fa-eye"></i>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );

  return (
    <div className="min-vh-100 bg-light py-4">
      <Container fluid>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Row className="mb-4">
            <Col>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h2 className="fw-bold mb-0">Patient Dashboard</h2>
                  <p className="text-muted">Manage your health and appointments</p>
                </div>
                {isAuthenticated && (
                  <div className="d-flex align-items-center gap-3">
                    <span className="text-muted">
                      Welcome, {currentUser?.firstName} {currentUser?.lastName}
                    </span>
                    <Button variant="outline-secondary" size="sm" onClick={handleLogout}>
                      <i className="fas fa-sign-out-alt me-1"></i>
                      Logout
                    </Button>
                  </div>
                )}
              </div>
            </Col>
          </Row>
        </motion.div>

        <Row className="mb-4">
          <Col>
            <Nav variant="tabs" activeKey={activeTab} onSelect={setActiveTab}>
              <Nav.Item>
                <Nav.Link eventKey="overview">
                  <i className="fas fa-tachometer-alt me-2"></i>
                  Overview
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="appointments">
                  <i className="fas fa-calendar me-2"></i>
                  Appointments
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="test-bookings">
                  <i className="fas fa-flask me-2"></i>
                  My Test Bookings
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="results">
                  <i className="fas fa-vial me-2"></i>
                  Test Results
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="contact-history">
                  <i className="fas fa-envelope me-2"></i>
                  Contact History
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="history">
                  <i className="fas fa-history me-2"></i>
                  Medical History
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
        </Row>

        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'appointments' && <AppointmentsTab />}
        {activeTab === 'test-bookings' && <TestBookingsTab />}
        {activeTab === 'results' && <TestResultsTab />}
        {activeTab === 'contact-history' && <ContactHistoryTab />}
        {activeTab === 'history' && <MedicalHistoryTab />}

        {/* Login Modal */}
        <Modal show={showLoginModal} onHide={() => {}} backdrop="static" keyboard={false}>
          <Modal.Header>
            <Modal.Title>Please Login</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {message.text && (
              <Alert variant={message.type === 'success' ? 'success' : 'danger'}>
                {message.text}
              </Alert>
            )}
            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter username (try: patient)"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter password (try: patient123)"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                  required
                />
              </Form.Group>
              <div className="d-grid">
                <Button type="submit" variant="primary" disabled={isLoading}>
                  {isLoading ? 'Logging in...' : 'Login'}
                </Button>
              </div>
            </Form>
            <div className="mt-3 text-center">
              <small className="text-muted">
                Demo credentials: <br/>
                Username: <strong>patient</strong><br/>
                Password: <strong>patient123</strong>
              </small>
            </div>
          </Modal.Body>
        </Modal>

        {/* Book Appointment Modal */}
        <Modal show={showBookingModal} onHide={() => setShowBookingModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Book New Appointment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {message.text && (
              <Alert variant={message.type === 'success' ? 'success' : 'danger'}>
                {message.text}
              </Alert>
            )}
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Doctor/Specialty</Form.Label>
                    <Form.Select 
                      name="doctorSpecialty"
                      value={appointmentForm.doctorSpecialty}
                      onChange={handleAppointmentChange}
                    >
                      <option value="">Select doctor or specialty</option>
                      <option value="cardiology">Cardiology</option>
                      <option value="general">General Physician</option>
                      <option value="dermatology">Dermatology</option>
                      <option value="orthopedic">Orthopedic</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Appointment Type</Form.Label>
                    <Form.Select 
                      name="appointmentType"
                      value={appointmentForm.appointmentType}
                      onChange={handleAppointmentChange}
                    >
                      <option value="">Select type</option>
                      <option value="consultation">Consultation</option>
                      <option value="follow-up">Follow-up</option>
                      <option value="emergency">Emergency</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Preferred Date</Form.Label>
                    <Form.Control 
                      type="date" 
                      name="preferredDate"
                      value={appointmentForm.preferredDate}
                      onChange={handleAppointmentChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Preferred Time</Form.Label>
                    <Form.Select 
                      name="preferredTime"
                      value={appointmentForm.preferredTime}
                      onChange={handleAppointmentChange}
                    >
                      <option value="">Select time slot</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Reason for Visit</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={3} 
                  placeholder="Describe your symptoms or reason for visit..."
                  name="reasonForVisit"
                  value={appointmentForm.reasonForVisit}
                  onChange={handleAppointmentChange}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowBookingModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleBookAppointment}
              disabled={isLoading}
            >
              {isLoading ? 'Booking...' : 'Book Appointment'}
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Book Test Modal */}
        <Modal show={showTestBookingModal} onHide={() => setShowTestBookingModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Book New Test</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {message.text && (
              <Alert variant={message.type === 'success' ? 'success' : 'danger'}>
                {message.text}
              </Alert>
            )}
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Test Name</Form.Label>
                    <Form.Select 
                      name="testName"
                      value={testBookingForm.testName}
                      onChange={handleTestBookingChange}
                      required
                    >
                      <option value="">Select Test</option>
                      <option value="Complete Blood Count (CBC)">Complete Blood Count (CBC)</option>
                      <option value="Lipid Profile">Lipid Profile</option>
                      <option value="Thyroid Function Test">Thyroid Function Test</option>
                      <option value="Blood Sugar (Fasting)">Blood Sugar (Fasting)</option>
                      <option value="Blood Sugar (Random)">Blood Sugar (Random)</option>
                      <option value="HbA1c">HbA1c</option>
                      <option value="Liver Function Test">Liver Function Test</option>
                      <option value="Kidney Function Test">Kidney Function Test</option>
                      <option value="Chest X-Ray">Chest X-Ray</option>
                      <option value="ECG">ECG</option>
                      <option value="Ultrasound">Ultrasound</option>
                      <option value="CT Scan">CT Scan</option>
                      <option value="MRI">MRI</option>
                      <option value="Vitamin D">Vitamin D</option>
                      <option value="Vitamin B12">Vitamin B12</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Test Category</Form.Label>
                    <Form.Select 
                      name="testCategory"
                      value={testBookingForm.testCategory}
                      onChange={handleTestBookingChange}
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="BLOOD_TEST">Blood Test</option>
                      <option value="IMAGING">Imaging</option>
                      <option value="CARDIAC">Cardiac</option>
                      <option value="HORMONE">Hormone</option>
                      <option value="VITAMIN">Vitamin</option>
                      <option value="INFECTIOUS_DISEASE">Infectious Disease</option>
                      <option value="CANCER_SCREENING">Cancer Screening</option>
                      <option value="GENERAL_HEALTH">General Health</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Preferred Date</Form.Label>
                    <Form.Control 
                      type="date" 
                      name="preferredDate"
                      value={testBookingForm.preferredDate}
                      onChange={handleTestBookingChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Preferred Time</Form.Label>
                    <Form.Select 
                      name="preferredTime"
                      value={testBookingForm.preferredTime}
                      onChange={handleTestBookingChange}
                      required
                    >
                      <option value="">Select Time</option>
                      <option value="08:00">8:00 AM</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                      <option value="17:00">5:00 PM</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Collection Type</Form.Label>
                    <Form.Select 
                      name="collectionType"
                      value={testBookingForm.collectionType}
                      onChange={handleTestBookingChange}
                      required
                    >
                      <option value="LAB_VISIT">Visit Lab</option>
                      <option value="HOME_COLLECTION">Home Collection</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  {testBookingForm.collectionType === 'HOME_COLLECTION' && (
                    <Form.Group className="mb-3">
                      <Form.Label>Home Address</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={2} 
                        name="homeAddress"
                        value={testBookingForm.homeAddress}
                        onChange={handleTestBookingChange}
                        placeholder="Enter your complete address for home collection"
                        required={testBookingForm.collectionType === 'HOME_COLLECTION'}
                      />
                    </Form.Group>
                  )}
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Special Instructions (Optional)</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={3} 
                  name="specialInstructions"
                  value={testBookingForm.specialInstructions}
                  onChange={handleTestBookingChange}
                  placeholder="Any special instructions or requirements..."
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowTestBookingModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleBookTest}
              disabled={isLoading}
            >
              {isLoading ? 'Booking...' : 'Book Test'}
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Order Medicine Modal */}
        <Modal show={showOrderMedicineModal} onHide={() => setShowOrderMedicineModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Order Medicine</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {message.text && (
              <Alert variant={message.type === 'success' ? 'success' : message.type === 'warning' ? 'warning' : 'danger'}>
                {message.text}
              </Alert>
            )}
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Upload Prescription</Form.Label>
                <Form.Control 
                  type="file" 
                  name="prescriptionFile"
                  onChange={handleMedicineOrderChange}
                  accept=".pdf,.jpg,.jpeg,.png"
                  required
                />
                <Form.Text className="text-muted">
                  Upload your prescription (PDF, JPG, PNG format)
                </Form.Text>
              </Form.Group>
              
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Delivery Address</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      rows={3} 
                      name="deliveryAddress"
                      value={medicineOrderForm.deliveryAddress}
                      onChange={handleMedicineOrderChange}
                      placeholder="Enter complete delivery address"
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Contact Number</Form.Label>
                    <Form.Control 
                      type="tel" 
                      name="phoneNumber"
                      value={medicineOrderForm.phoneNumber}
                      onChange={handleMedicineOrderChange}
                      placeholder="Phone number for delivery contact"
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Urgency</Form.Label>
                    <Form.Select 
                      name="urgency"
                      value={medicineOrderForm.urgency}
                      onChange={handleMedicineOrderChange}
                    >
                      <option value="NORMAL">Normal (2-3 days)</option>
                      <option value="URGENT">Urgent (Same day)</option>
                      <option value="EMERGENCY">Emergency (Within 2 hours)</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              
              <Form.Group className="mb-3">
                <Form.Label>Additional Notes (Optional)</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={2} 
                  name="notes"
                  value={medicineOrderForm.notes}
                  onChange={handleMedicineOrderChange}
                  placeholder="Any specific instructions or requirements..."
                />
              </Form.Group>

              <Alert variant="info">
                <i className="fas fa-info-circle me-2"></i>
                <strong>Note:</strong> Our pharmacy team will verify your prescription and contact you with pricing and delivery details.
              </Alert>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowOrderMedicineModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleOrderMedicine}
              disabled={isLoading}
            >
              {isLoading ? 'Submitting...' : 'Submit Order'}
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Update Profile Modal */}
        <Modal show={showProfileModal} onHide={() => setShowProfileModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Update Profile</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {message.text && (
              <Alert variant={message.type === 'success' ? 'success' : 'danger'}>
                {message.text}
              </Alert>
            )}
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>First Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="firstName"
                      value={profileForm.firstName}
                      onChange={handleProfileChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="lastName"
                      value={profileForm.lastName}
                      onChange={handleProfileChange}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control 
                      type="email" 
                      name="email"
                      value={profileForm.email}
                      onChange={handleProfileChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control 
                      type="tel" 
                      name="phoneNumber"
                      value={profileForm.phoneNumber}
                      onChange={handleProfileChange}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Date of Birth</Form.Label>
                    <Form.Control 
                      type="date" 
                      name="dateOfBirth"
                      value={profileForm.dateOfBirth}
                      onChange={handleProfileChange}
                    />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Blood Group</Form.Label>
                    <Form.Select 
                      name="bloodGroup"
                      value={profileForm.bloodGroup}
                      onChange={handleProfileChange}
                    >
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Gender</Form.Label>
                    <Form.Select 
                      name="gender"
                      value={profileForm.gender}
                      onChange={handleProfileChange}
                    >
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="OTHER">Other</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={2} 
                  name="address"
                  value={profileForm.address}
                  onChange={handleProfileChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Emergency Contact</Form.Label>
                <Form.Control 
                  type="text" 
                  name="emergencyContact"
                  value={profileForm.emergencyContact}
                  onChange={handleProfileChange}
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowProfileModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleUpdateProfile}
              disabled={isLoading}
            >
              {isLoading ? 'Updating...' : 'Update Profile'}
            </Button>
          </Modal.Footer>
        </Modal>

        {/* View Appointment Modal */}
        <Modal show={showViewAppointmentModal} onHide={() => setShowViewAppointmentModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Appointment Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedAppointment && (
              <Row>
                <Col md={6}>
                  <Card className="border-0 bg-light mb-3">
                    <Card.Body>
                      <h6 className="text-muted mb-2">Doctor Information</h6>
                      <h5 className="fw-bold mb-1">{selectedAppointment.doctorName}</h5>
                      <p className="text-primary mb-1">{selectedAppointment.specialty}</p>
                      <p className="mb-0">
                        <i className="fas fa-phone me-2"></i>
                        {selectedAppointment.phone || 'Not available'}
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={6}>
                  <Card className="border-0 bg-light mb-3">
                    <Card.Body>
                      <h6 className="text-muted mb-2">Appointment Details</h6>
                      <p className="mb-1">
                        <i className="fas fa-calendar me-2"></i>
                        <strong>Date:</strong> {new Date(selectedAppointment.date).toLocaleDateString()}
                      </p>
                      <p className="mb-1">
                        <i className="fas fa-clock me-2"></i>
                        <strong>Time:</strong> {selectedAppointment.time}
                      </p>
                      <p className="mb-1">
                        <i className="fas fa-stethoscope me-2"></i>
                        <strong>Type:</strong> {selectedAppointment.type}
                      </p>
                      <p className="mb-0">
                        <i className="fas fa-info-circle me-2"></i>
                        <Badge bg={selectedAppointment.status === 'CONFIRMED' ? 'success' : 'warning'}>
                          {selectedAppointment.status}
                        </Badge>
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={12}>
                  <Card className="border-0 bg-light">
                    <Card.Body>
                      <h6 className="text-muted mb-2">Location Information</h6>
                      <p className="mb-1">
                        <i className="fas fa-hospital me-2"></i>
                        <strong>Center:</strong> {selectedAppointment.center || 'Main Hospital'}
                      </p>
                      <p className="mb-0">
                        <i className="fas fa-map-marker-alt me-2"></i>
                        <strong>Address:</strong> {selectedAppointment.address || 'Address not available'}
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowViewAppointmentModal(false)}>
              Close
            </Button>
            {selectedAppointment && (
              <>
                <Button 
                  variant="success" 
                  onClick={() => {
                    setShowViewAppointmentModal(false);
                    handleEditAppointment(selectedAppointment);
                  }}
                >
                  <i className="fas fa-edit me-2"></i>
                  Edit Appointment
                </Button>
                <Button 
                  variant="danger" 
                  onClick={() => {
                    setShowViewAppointmentModal(false);
                    handleCancelAppointment(selectedAppointment.id);
                  }}
                >
                  <i className="fas fa-times me-2"></i>
                  Cancel Appointment
                </Button>
              </>
            )}
          </Modal.Footer>
        </Modal>

        {/* View Test Booking Modal */}
        <Modal show={showViewTestBookingModal} onHide={() => setShowViewTestBookingModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Test Booking Details</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedTestBooking && (
              <Row>
                <Col md={6}>
                  <Card className="border-0 bg-light mb-3">
                    <Card.Body>
                      <h6 className="text-muted mb-2">Test Information</h6>
                      <h5 className="fw-bold mb-1">{selectedTestBooking.testName}</h5>
                      <p className="mb-1">
                        <Badge bg="secondary">{selectedTestBooking.category}</Badge>
                      </p>
                      <p className="mb-0">
                        <i className="fas fa-rupee-sign me-2"></i>
                        <strong>Amount:</strong> ₹{selectedTestBooking.totalAmount}
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={6}>
                  <Card className="border-0 bg-light mb-3">
                    <Card.Body>
                      <h6 className="text-muted mb-2">Booking Details</h6>
                      <p className="mb-1">
                        <i className="fas fa-hashtag me-2"></i>
                        <strong>Booking ID:</strong> {selectedTestBooking.bookingReference}
                      </p>
                      <p className="mb-1">
                        <i className="fas fa-calendar me-2"></i>
                        <strong>Booked On:</strong> {new Date(selectedTestBooking.createdAt).toLocaleDateString()}
                      </p>
                      <p className="mb-1">
                        <i className="fas fa-calendar-check me-2"></i>
                        <strong>Appointment Date:</strong> {
                          selectedTestBooking.appointmentDate ? 
                          new Date(selectedTestBooking.appointmentDate).toLocaleDateString() : 
                          'Not scheduled'
                        }
                      </p>
                      <p className="mb-0">
                        <i className="fas fa-info-circle me-2"></i>
                        <Badge bg={
                          selectedTestBooking.status === 'CONFIRMED' ? 'success' : 
                          selectedTestBooking.status === 'PENDING' ? 'warning' : 
                          selectedTestBooking.status === 'COMPLETED' ? 'primary' : 
                          selectedTestBooking.status === 'CANCELLED' ? 'danger' : 'secondary'
                        }>
                          {selectedTestBooking.status}
                        </Badge>
                      </p>
                    </Card.Body>
                  </Card>
                </Col>
                {selectedTestBooking.instructions && (
                  <Col md={12}>
                    <Card className="border-0 bg-light">
                      <Card.Body>
                        <h6 className="text-muted mb-2">Instructions</h6>
                        <p className="mb-0">{selectedTestBooking.instructions}</p>
                      </Card.Body>
                    </Card>
                  </Col>
                )}
              </Row>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowViewTestBookingModal(false)}>
              Close
            </Button>
            {selectedTestBooking && selectedTestBooking.status === 'PENDING' && (
              <Button 
                variant="danger" 
                onClick={() => {
                  setShowViewTestBookingModal(false);
                  handleCancelTestBooking(selectedTestBooking.id);
                }}
              >
                <i className="fas fa-times me-2"></i>
                Cancel Booking
              </Button>
            )}
          </Modal.Footer>
        </Modal>

        {/* Edit Appointment Modal */}
        <Modal show={showEditAppointmentModal} onHide={() => setShowEditAppointmentModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Edit Appointment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              {message.text && (
                <Alert variant={message.type === 'error' ? 'danger' : 'success'}>
                  {message.text}
                </Alert>
              )}
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Doctor Specialty</Form.Label>
                    <Form.Select 
                      name="doctorSpecialty"
                      value={appointmentForm.doctorSpecialty}
                      onChange={handleAppointmentChange}
                      required
                    >
                      <option value="">Select Specialty</option>
                      <option value="General Medicine">General Medicine</option>
                      <option value="Cardiology">Cardiology</option>
                      <option value="Dermatology">Dermatology</option>
                      <option value="Orthopedics">Orthopedics</option>
                      <option value="Pediatrics">Pediatrics</option>
                      <option value="Neurology">Neurology</option>
                      <option value="Gynecology">Gynecology</option>
                      <option value="Ophthalmology">Ophthalmology</option>
                      <option value="ENT">ENT</option>
                      <option value="Psychiatry">Psychiatry</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Appointment Type</Form.Label>
                    <Form.Select 
                      name="appointmentType"
                      value={appointmentForm.appointmentType}
                      onChange={handleAppointmentChange}
                      required
                    >
                      <option value="">Select Type</option>
                      <option value="Consultation">Consultation</option>
                      <option value="Follow-up">Follow-up</option>
                      <option value="Emergency">Emergency</option>
                      <option value="Routine Check-up">Routine Check-up</option>
                      <option value="Specialist Visit">Specialist Visit</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Preferred Date</Form.Label>
                    <Form.Control 
                      type="date" 
                      name="preferredDate"
                      value={appointmentForm.preferredDate}
                      onChange={handleAppointmentChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Preferred Time</Form.Label>
                    <Form.Select 
                      name="preferredTime"
                      value={appointmentForm.preferredTime}
                      onChange={handleAppointmentChange}
                      required
                    >
                      <option value="">Select Time</option>
                      <option value="9:00 AM">9:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="4:00 PM">4:00 PM</option>
                      <option value="5:00 PM">5:00 PM</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Reason for Visit</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={3} 
                  name="reasonForVisit"
                  value={appointmentForm.reasonForVisit}
                  onChange={handleAppointmentChange}
                  placeholder="Please describe your symptoms or reason for visit..."
                />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEditAppointmentModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleUpdateAppointment}
              disabled={isLoading}
            >
              {isLoading ? 'Updating...' : 'Update Appointment'}
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </div>
  );
};

export default PatientDashboard;
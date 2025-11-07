import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form, Nav, Alert, InputGroup } from 'react-bootstrap';
import { motion } from 'framer-motion';
import axios from 'axios';
import AuthService from '../services/authService';

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [showPatientDetailsModal, setShowPatientDetailsModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [testBookings, setTestBookings] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [stats, setStats] = useState({
    todayAppointments: 0,
    patientsSeen: 0,
    pendingResults: 0,
    reportsToReview: 0
  });

  useEffect(() => {
    loadDoctorData();
  }, []);

  const loadDoctorData = async () => {
    try {
      // Enhanced mock data for demonstration
      const today = new Date().toISOString().split('T')[0];
      
      const mockAppointments = [
        {
          id: 1,
          patientName: 'Priya Singh',
          time: '09:00 AM',
          date: today,
          status: 'Waiting',
          type: 'Consultation',
          patientId: 'P001',
          urgency: 'normal'
        },
        {
          id: 2,
          patientName: 'Rajesh Kumar',
          time: '10:30 AM',
          date: today,
          status: 'In Consultation',
          type: 'Follow-up',
          patientId: 'P002',
          urgency: 'normal'
        },
        {
          id: 3,
          patientName: 'Anita Sharma',
          time: '11:15 AM',
          date: today,
          status: 'Waiting',
          type: 'Emergency',
          patientId: 'P003',
          urgency: 'high'
        },
        {
          id: 4,
          patientName: 'Vikram Patel',
          time: '02:00 PM',
          date: today,
          status: 'Completed',
          type: 'Consultation',
          patientId: 'P004',
          urgency: 'normal'
        },
        {
          id: 5,
          patientName: 'Sunita Gupta',
          time: '03:30 PM',
          date: today,
          status: 'Scheduled',
          type: 'Follow-up',
          patientId: 'P005',
          urgency: 'normal'
        }
      ];

      const mockPatients = [
        {
          id: 'P001',
          name: 'Priya Singh',
          age: 28,
          gender: 'Female',
          lastVisit: '2024-01-15',
          condition: 'Hypertension',
          phone: '+91-9876543210',
          bloodGroup: 'A+',
          allergies: 'None known'
        },
        {
          id: 'P002',
          name: 'Rajesh Kumar',
          age: 45,
          gender: 'Male',
          lastVisit: '2024-01-14',
          condition: 'Diabetes Type 2',
          phone: '+91-9876543211',
          bloodGroup: 'B+',
          allergies: 'Penicillin'
        },
        {
          id: 'P003',
          name: 'Anita Sharma',
          age: 35,
          gender: 'Female',
          lastVisit: '2024-01-10',
          condition: 'Chest Pain',
          phone: '+91-9876543212',
          bloodGroup: 'O+',
          allergies: 'None known'
        }
      ];

      const mockTestResults = [
        {
          id: 1,
          patientName: 'Priya Singh',
          testName: 'Blood Pressure Monitoring',
          date: today,
          status: 'CRITICAL',
          result: 'High - 180/110 mmHg',
          priority: 'urgent'
        },
        {
          id: 2,
          patientName: 'Rajesh Kumar',
          testName: 'HbA1c Test',
          date: '2024-01-14',
          status: 'COMPLETED',
          result: '8.2% - Poor Control',
          priority: 'high'
        },
        {
          id: 3,
          patientName: 'Anita Sharma',
          testName: 'ECG',
          date: today,
          status: 'PENDING',
          result: 'Processing',
          priority: 'normal'
        }
      ];

      // Critical alerts
      const mockAlerts = [
        {
          id: 1,
          type: 'critical',
          message: 'New critical report for Priya Singh - BP: 180/110',
          time: '5 minutes ago',
          patientId: 'P001'
        },
        {
          id: 2,
          type: 'urgent',
          message: 'Emergency patient Anita Sharma waiting',
          time: '10 minutes ago',
          patientId: 'P003'
        },
        {
          id: 3,
          type: 'info',
          message: 'Lab results ready for Rajesh Kumar',
          time: '1 hour ago',
          patientId: 'P002'
        }
      ];

      setAppointments(mockAppointments);
      setPatients(mockPatients);
      setTestResults(mockTestResults);
      setAlerts(mockAlerts);

      // Load real test bookings from API
      try {
        const bookingsResponse = await axios.get('http://localhost:8080/api/test-bookings', {
          headers: {
            'Authorization': `Bearer ${AuthService.getToken()}`
          }
        });
        setTestBookings(bookingsResponse.data);
      } catch (apiError) {
        console.error('Error loading test bookings:', apiError);
        setTestBookings([]);
      }

      // Calculate enhanced stats
      const todayAppointments = mockAppointments.filter(apt => apt.date === today).length;
      const patientsSeen = mockAppointments.filter(apt => apt.status === 'Completed').length;
      const pendingResults = mockTestResults.filter(result => result.status === 'PENDING').length;
      const reportsToReview = mockTestResults.filter(result => result.priority === 'urgent' || result.priority === 'high').length;

      setStats({
        todayAppointments,
        patientsSeen,
        pendingResults,
        reportsToReview
      });
    } catch (error) {
      console.error('Error loading doctor data:', error);
    }
  };

  const updateBookingStatus = async (bookingId, newStatus) => {
    try {
      await axios.put(`http://localhost:8080/api/test-bookings/${bookingId}/status`, 
        { status: newStatus },
        {
          headers: {
            'Authorization': `Bearer ${AuthService.getToken()}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      // Refresh the bookings list
      const bookingsResponse = await axios.get('http://localhost:8080/api/test-bookings', {
        headers: {
          'Authorization': `Bearer ${AuthService.getToken()}`
        }
      });
      setTestBookings(bookingsResponse.data);
      
      // Show success message
      console.log(`Booking ${bookingId} status updated to ${newStatus}`);
    } catch (error) {
      console.error('Error updating booking status:', error);
    }
  };

  const handleViewPatientDetails = (patientId) => {
    const patient = patients.find(p => p.id === patientId);
    setSelectedPatient(patient);
    setShowPatientDetailsModal(true);
  };

  const handleUpdateAppointmentStatus = (appointmentId, newStatus) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      )
    );
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Waiting': return 'warning';
      case 'In Consultation': return 'primary';
      case 'Completed': return 'success';
      case 'Scheduled': return 'info';
      default: return 'secondary';
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'danger';
      case 'normal': return 'primary';
      default: return 'secondary';
    }
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: { delay: index * 0.1, duration: 0.5 }
    })
  };

  const StatCard = ({ title, value, icon, color, index }) => (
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
            <h3 className="mb-0 fw-bold">{value}</h3>
            <p className="text-muted mb-0">{title}</p>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  );

  const OverviewTab = () => (
    <div>
      {/* Quick Patient Search */}
      <Row className="mb-4">
        <Col lg={8}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <h5 className="mb-3">
                <i className="fas fa-search text-primary me-2"></i>
                Quick Patient Search
              </h5>
              <InputGroup size="lg">
                <InputGroup.Text>
                  <i className="fas fa-search text-muted"></i>
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search by patient name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-0 shadow-none"
                />
              </InputGroup>
              {searchQuery && (
                <div className="mt-3">
                  <small className="text-muted">Found {filteredPatients.length} patient(s)</small>
                  {filteredPatients.slice(0, 3).map(patient => (
                    <div key={patient.id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                      <div>
                        <strong>{patient.name}</strong> - {patient.id}
                        <br />
                        <small className="text-muted">{patient.condition}</small>
                      </div>
                      <Button 
                        size="sm" 
                        variant="outline-primary"
                        onClick={() => handleViewPatientDetails(patient.id)}
                      >
                        View Details
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          {/* Alerts & Notifications */}
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white">
              <h6 className="mb-0 text-danger">
                <i className="fas fa-bell me-2"></i>
                Urgent Alerts
              </h6>
            </Card.Header>
            <Card.Body className="p-2">
              {alerts.slice(0, 3).map(alert => (
                <div key={alert.id} className={`p-2 mb-2 rounded border-start border-3 border-${alert.type === 'critical' ? 'danger' : alert.type === 'urgent' ? 'warning' : 'info'}`}>
                  <div className="small fw-bold">{alert.message}</div>
                  <div className="text-muted" style={{fontSize: '0.75rem'}}>{alert.time}</div>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Key Metrics */}
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <StatCard 
            title="Appointments Today" 
            value={stats.todayAppointments} 
            icon="fa-calendar-day" 
            color="primary" 
            index={0} 
          />
        </Col>
        <Col md={3} className="mb-3">
          <StatCard 
            title="Patients Seen" 
            value={stats.patientsSeen} 
            icon="fa-user-check" 
            color="success" 
            index={1} 
          />
        </Col>
        <Col md={3} className="mb-3">
          <StatCard 
            title="Reports to Review" 
            value={stats.reportsToReview} 
            icon="fa-file-medical" 
            color="warning" 
            index={2} 
          />
        </Col>
        <Col md={3} className="mb-3">
          <StatCard 
            title="Pending Results" 
            value={stats.pendingResults} 
            icon="fa-clock" 
            color="info" 
            index={3} 
          />
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row className="mb-4">
        <Col lg={8}>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="border-0">Patient</th>
                    <th className="border-0">Test</th>
                    <th className="border-0">Result</th>
                    <th className="border-0">Priority</th>
                    <th className="border-0">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {testResults
                    .filter(result => result.priority === 'urgent' || result.priority === 'high')
                    .map((result, index) => (
                    <tr key={index} className={result.priority === 'urgent' ? 'table-danger' : 'table-warning'}>
                      <td className="fw-bold">{result.patientName}</td>
                      <td>{result.testName}</td>
                      <td>
                        <Badge bg={result.status === 'CRITICAL' ? 'danger' : 'warning'}>
                          {result.result}
                        </Badge>
                      </td>
                      <td>
                        <Badge bg={result.priority === 'urgent' ? 'danger' : 'warning'}>
                          {result.priority.toUpperCase()}
                        </Badge>
                      </td>
                      <td>
                        <Button variant="outline-primary" size="sm">
                          <i className="fas fa-eye me-1"></i>
                          Review
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white">
              <h6 className="mb-0 text-primary">
                <i className="fas fa-bolt me-2"></i>
                Quick Actions
              </h6>
            </Card.Header>
            <Card.Body className="d-flex flex-column">
              <div className="d-grid gap-3 flex-grow-1">
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="d-flex align-items-center justify-content-start"
                  onClick={() => setShowAppointmentModal(true)}
                >
                  <i className="fas fa-calendar-plus me-3" style={{fontSize: '1.2rem'}}></i>
                  <div className="text-start">
                    <div className="fw-bold">Schedule Appointment</div>
                    <small className="opacity-75">Book patient consultation</small>
                  </div>
                </Button>
                
                <Button 
                  variant="success" 
                  size="lg" 
                  className="d-flex align-items-center justify-content-start"
                  onClick={() => setShowPatientModal(true)}
                >
                  <i className="fas fa-user-plus me-3" style={{fontSize: '1.2rem'}}></i>
                  <div className="text-start">
                    <div className="fw-bold">Add Patient Record</div>
                    <small className="opacity-75">Register new patient</small>
                  </div>
                </Button>
                
                <Button 
                  variant="info" 
                  size="lg" 
                  className="d-flex align-items-center justify-content-start"
                  onClick={() => setActiveTab('results')}
                >
                  <i className="fas fa-prescription me-3" style={{fontSize: '1.2rem'}}></i>
                  <div className="text-start">
                    <div className="fw-bold">Write Prescription</div>
                    <small className="opacity-75">Create medical prescription</small>
                  </div>
                </Button>
                
                <Button 
                  variant="warning" 
                  size="lg" 
                  className="d-flex align-items-center justify-content-start"
                  onClick={() => setActiveTab('patients')}
                >
                  <i className="fas fa-notes-medical me-3" style={{fontSize: '1.2rem'}}></i>
                  <div className="text-start">
                    <div className="fw-bold">Medical Notes</div>
                    <small className="opacity-75">Update patient records</small>
                  </div>
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Today's Patient Queue */}
      <Row className="mb-4">
        <Col lg={12}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">
                <i className="fas fa-list-ul me-2"></i>
                Today's Patient Queue
                <Badge bg="light" text="dark" className="ms-2">
                  {appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length} patients
                </Badge>
              </h5>
            </Card.Header>
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="border-0">Time</th>
                    <th className="border-0">Patient</th>
                    <th className="border-0">Type</th>
                    <th className="border-0">Status</th>
                    <th className="border-0">Priority</th>
                    <th className="border-0">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments
                    .filter(apt => apt.date === new Date().toISOString().split('T')[0])
                    .sort((a, b) => a.time.localeCompare(b.time))
                    .map((appointment, index) => (
                    <tr key={index} className={appointment.urgency === 'high' ? 'table-warning' : ''}>
                      <td className="fw-bold text-primary">{appointment.time}</td>
                      <td>
                        <div>
                          <strong>{appointment.patientName}</strong>
                          <br />
                          <small className="text-muted">ID: {appointment.patientId}</small>
                        </div>
                      </td>
                      <td>
                        <Badge bg={appointment.type === 'Emergency' ? 'danger' : 'secondary'}>
                          {appointment.type}
                        </Badge>
                      </td>
                      <td>
                        <Badge bg={getStatusBadgeVariant(appointment.status)}>
                          {appointment.status}
                        </Badge>
                      </td>
                      <td>
                        <i className={`fas fa-circle text-${getUrgencyColor(appointment.urgency)}`}></i>
                        <span className="ms-1">{appointment.urgency}</span>
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <Button 
                            variant="outline-primary" 
                            size="sm"
                            onClick={() => handleViewPatientDetails(appointment.patientId)}
                          >
                            <i className="fas fa-eye"></i>
                          </Button>
                          {appointment.status === 'Waiting' && (
                            <Button 
                              variant="outline-success" 
                              size="sm"
                              onClick={() => handleUpdateAppointmentStatus(appointment.id, 'In Consultation')}
                            >
                              <i className="fas fa-play"></i>
                            </Button>
                          )}
                          {appointment.status === 'In Consultation' && (
                            <Button 
                              variant="outline-info" 
                              size="sm"
                              onClick={() => handleUpdateAppointmentStatus(appointment.id, 'Completed')}
                            >
                              <i className="fas fa-check"></i>
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );

  const AppointmentsTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">All Appointments</h5>
        <Button variant="primary" onClick={() => setShowAppointmentModal(true)}>
          <i className="fas fa-plus me-2"></i>
          New Appointment
        </Button>
      </Card.Header>
      <Card.Body>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Patient</th>
              <th>Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment, index) => (
              <tr key={index}>
                <td>{new Date(appointment.date).toLocaleDateString()}</td>
                <td>{appointment.time}</td>
                <td>{appointment.patientName}</td>
                <td>{appointment.type}</td>
                <td>
                  <Badge bg={appointment.status === 'CONFIRMED' ? 'success' : 'warning'}>
                    {appointment.status}
                  </Badge>
                </td>
                <td>
                  <Button variant="outline-primary" size="sm" className="me-1">
                    <i className="fas fa-edit"></i>
                  </Button>
                  <Button variant="outline-success" size="sm" className="me-1">
                    <i className="fas fa-check"></i>
                  </Button>
                  <Button variant="outline-danger" size="sm">
                    <i className="fas fa-times"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );

  const PatientsTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Patient Records</h5>
        <Button variant="primary" onClick={() => setShowPatientModal(true)}>
          <i className="fas fa-plus me-2"></i>
          Add Patient
        </Button>
      </Card.Header>
      <Card.Body>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Last Visit</th>
              <th>Condition</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient, index) => (
              <tr key={index}>
                <td className="fw-bold">{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{new Date(patient.lastVisit).toLocaleDateString()}</td>
                <td>
                  <Badge bg="info">{patient.condition}</Badge>
                </td>
                <td>
                  <Button variant="outline-primary" size="sm" className="me-1">
                    <i className="fas fa-eye"></i>
                  </Button>
                  <Button variant="outline-success" size="sm" className="me-1">
                    <i className="fas fa-edit"></i>
                  </Button>
                  <Button variant="outline-info" size="sm">
                    <i className="fas fa-notes-medical"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );

  const AppointmentsTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">All Appointments</h5>
          <Button variant="primary" onClick={() => setShowAppointmentModal(true)}>
            <i className="fas fa-plus me-2"></i>
            Schedule New
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Patient</th>
              <th>Type</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment, index) => (
              <tr key={index} className={appointment.urgency === 'high' ? 'table-warning' : ''}>
                <td className="fw-bold text-primary">{new Date(appointment.date).toLocaleDateString()}</td>
                <td className="fw-bold">{appointment.time}</td>
                <td>
                  <div>
                    <strong>{appointment.patientName}</strong>
                    <br />
                    <small className="text-muted">ID: {appointment.patientId}</small>
                  </div>
                </td>
                <td>
                  <Badge bg={appointment.type === 'Emergency' ? 'danger' : 'secondary'}>
                    {appointment.type}
                  </Badge>
                </td>
                <td>
                  <Badge bg={getStatusBadgeVariant(appointment.status)}>
                    {appointment.status}
                  </Badge>
                </td>
                <td>
                  <i className={`fas fa-circle text-${getUrgencyColor(appointment.urgency)}`}></i>
                  <span className="ms-1">{appointment.urgency}</span>
                </td>
                <td>
                  <div className="d-flex gap-1">
                    <Button 
                      variant="outline-primary" 
                      size="sm"
                      onClick={() => handleViewPatientDetails(appointment.patientId)}
                      title="View Patient Details"
                    >
                      <i className="fas fa-eye"></i>
                    </Button>
                    {appointment.status === 'Waiting' && (
                      <Button 
                        variant="outline-success" 
                        size="sm"
                        onClick={() => handleUpdateAppointmentStatus(appointment.id, 'In Consultation')}
                        title="Start Consultation"
                      >
                        <i className="fas fa-play"></i>
                      </Button>
                    )}
                    {appointment.status === 'In Consultation' && (
                      <Button 
                        variant="outline-info" 
                        size="sm"
                        onClick={() => handleUpdateAppointmentStatus(appointment.id, 'Completed')}
                        title="Mark as Completed"
                      >
                        <i className="fas fa-check"></i>
                      </Button>
                    )}
                    <Button 
                      variant="outline-warning" 
                      size="sm"
                      title="Reschedule"
                    >
                      <i className="fas fa-calendar-alt"></i>
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );

  const PatientsTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Patient Records</h5>
          <Button variant="success" onClick={() => setShowPatientModal(true)}>
            <i className="fas fa-plus me-2"></i>
            Add Patient
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Last Visit</th>
              <th>Condition</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient, index) => (
              <tr key={index}>
                <td className="fw-bold">{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{new Date(patient.lastVisit).toLocaleDateString()}</td>
                <td>
                  <Badge bg="info">{patient.condition}</Badge>
                </td>
                <td>
                  <Button 
                    variant="outline-primary" 
                    size="sm" 
                    className="me-1"
                    onClick={() => handleViewPatientDetails(patient.id)}
                    title="View Details"
                  >
                    <i className="fas fa-eye"></i>
                  </Button>
                  <Button 
                    variant="outline-success" 
                    size="sm" 
                    className="me-1"
                    title="Edit Patient"
                  >
                    <i className="fas fa-edit"></i>
                  </Button>
                  <Button 
                    variant="outline-info" 
                    size="sm"
                    title="Medical Notes"
                  >
                    <i className="fas fa-notes-medical"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );

  const TestResultsTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white">
        <h5 className="mb-0">Test Results Management</h5>
      </Card.Header>
      <Card.Body>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Patient</th>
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
                <td>{result.patientName}</td>
                <td>{result.testName}</td>
                <td>{new Date(result.date).toLocaleDateString()}</td>
                <td>
                  <Badge bg={result.status === 'COMPLETED' ? 'success' : 'warning'}>
                    {result.status}
                  </Badge>
                </td>
                <td>{result.result}</td>
                <td>
                  <Button variant="outline-primary" size="sm" className="me-1">
                    <i className="fas fa-download"></i>
                  </Button>
                  <Button variant="outline-success" size="sm" className="me-1">
                    <i className="fas fa-share"></i>
                  </Button>
                  <Button variant="outline-info" size="sm">
                    <i className="fas fa-edit"></i>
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
          <h5 className="mb-0">Test Booking Management</h5>
          <div>
            <Badge bg="primary" className="me-2">{testBookings.length} Total</Badge>
            <Badge bg="warning">{testBookings.filter(b => b.status === 'PENDING').length} Pending</Badge>
          </div>
        </div>
      </Card.Header>
      <Card.Body>
        {testBookings.length === 0 ? (
          <div className="text-center py-4">
            <i className="fas fa-flask fa-3x text-muted mb-3"></i>
            <h5 className="text-muted">No test bookings found</h5>
            <p className="text-muted">Test bookings will appear here for management</p>
          </div>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Patient Details</th>
                <th>Test Info</th>
                <th>Appointment</th>
                <th>Status</th>
                <th>Payment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {testBookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="fw-bold">{booking.bookingReference}</td>
                  <td>
                    <div>
                      <div className="fw-bold">{booking.fullName}</div>
                      <small className="text-muted">{booking.email}</small><br/>
                      <small className="text-muted">{booking.phone}</small>
                    </div>
                  </td>
                  <td>
                    <div>
                      <div className="fw-bold">{booking.testName}</div>
                      <Badge bg="secondary" className="me-1">{booking.category}</Badge>
                      <Badge bg="info">₹{booking.totalAmount}</Badge>
                    </div>
                  </td>
                  <td>
                    <div>
                      {booking.appointmentDate ? (
                        <>
                          <div>{new Date(booking.appointmentDate).toLocaleDateString()}</div>
                          <small className="text-muted">{booking.timeSlot}</small>
                        </>
                      ) : (
                        <span className="text-muted">Not scheduled</span>
                      )}
                    </div>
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
                  <td>
                    <Badge bg={
                      booking.paymentStatus === 'PAID' ? 'success' : 
                      booking.paymentStatus === 'PENDING' ? 'warning' : 'danger'
                    }>
                      {booking.paymentStatus}
                    </Badge>
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      <Button variant="outline-primary" size="sm" title="View Details">
                        <i className="fas fa-eye"></i>
                      </Button>
                      {booking.status === 'PENDING' && (
                        <Button 
                          variant="outline-success" 
                          size="sm" 
                          title="Confirm Booking"
                          onClick={() => updateBookingStatus(booking.id, 'CONFIRMED')}
                        >
                          <i className="fas fa-check"></i>
                        </Button>
                      )}
                      {booking.status === 'CONFIRMED' && (
                        <Button 
                          variant="outline-info" 
                          size="sm" 
                          title="Mark Complete"
                          onClick={() => updateBookingStatus(booking.id, 'COMPLETED')}
                        >
                          <i className="fas fa-clipboard-check"></i>
                        </Button>
                      )}
                      <Button variant="outline-warning" size="sm" title="Schedule">
                        <i className="fas fa-calendar-alt"></i>
                      </Button>
                    </div>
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
              <h2 className="fw-bold mb-0">Doctor Dashboard</h2>
              <p className="text-muted">Manage your patients and appointments</p>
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
                  Test Bookings
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="patients">
                  <i className="fas fa-users me-2"></i>
                  Patients
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="results">
                  <i className="fas fa-vial me-2"></i>
                  Test Results
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
        </Row>

        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'appointments' && <AppointmentsTab />}
        {activeTab === 'test-bookings' && <TestBookingsTab />}
        {activeTab === 'patients' && <PatientsTab />}
        {activeTab === 'results' && <TestResultsTab />}

        {/* Schedule Appointment Modal */}
        <Modal show={showAppointmentModal} onHide={() => setShowAppointmentModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Schedule New Appointment</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Patient Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter patient name" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Appointment Type</Form.Label>
                    <Form.Select>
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
                    <Form.Label>Date</Form.Label>
                    <Form.Control type="date" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Time</Form.Label>
                    <Form.Control type="time" />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Notes</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder="Additional notes..." />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowAppointmentModal(false)}>
              Cancel
            </Button>
            <Button variant="primary">
              Schedule Appointment
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Add Patient Modal */}
        <Modal show={showPatientModal} onHide={() => setShowPatientModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Add Patient Record</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>First Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter first name" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter last name" />
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Age</Form.Label>
                    <Form.Control type="number" placeholder="Age" />
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Gender</Form.Label>
                    <Form.Select>
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={4}>
                  <Form.Group className="mb-3">
                    <Form.Label>Blood Group</Form.Label>
                    <Form.Select>
                      <option value="">Select blood group</option>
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
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Medical History</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder="Enter medical history..." />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Current Condition</Form.Label>
                <Form.Control type="text" placeholder="Current medical condition" />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowPatientModal(false)}>
              Cancel
            </Button>
            <Button variant="primary">
              Add Patient
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Patient Details Modal */}
        <Modal show={showPatientDetailsModal} onHide={() => setShowPatientDetailsModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>
              <i className="fas fa-user-circle me-2 text-primary"></i>
              Patient Details
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedPatient && (
              <div>
                <Row className="mb-4">
                  <Col md={6}>
                    <Card className="border-primary">
                      <Card.Header className="bg-primary text-white">
                        <h6 className="mb-0">
                          <i className="fas fa-user me-2"></i>
                          Personal Information
                        </h6>
                      </Card.Header>
                      <Card.Body>
                        <div className="mb-2">
                          <strong>Name:</strong> {selectedPatient.name}
                        </div>
                        <div className="mb-2">
                          <strong>Patient ID:</strong> {selectedPatient.id}
                        </div>
                        <div className="mb-2">
                          <strong>Age:</strong> {selectedPatient.age}
                        </div>
                        <div className="mb-2">
                          <strong>Gender:</strong> {selectedPatient.gender}
                        </div>
                        <div className="mb-2">
                          <strong>Phone:</strong> {selectedPatient.phone}
                        </div>
                        <div className="mb-2">
                          <strong>Blood Group:</strong> 
                          <Badge bg="info" className="ms-2">{selectedPatient.bloodGroup}</Badge>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={6}>
                    <Card className="border-success">
                      <Card.Header className="bg-success text-white">
                        <h6 className="mb-0">
                          <i className="fas fa-notes-medical me-2"></i>
                          Medical Information
                        </h6>
                      </Card.Header>
                      <Card.Body>
                        <div className="mb-2">
                          <strong>Current Condition:</strong>
                          <Badge bg="warning" className="ms-2">{selectedPatient.condition}</Badge>
                        </div>
                        <div className="mb-2">
                          <strong>Last Visit:</strong> {new Date(selectedPatient.lastVisit).toLocaleDateString()}
                        </div>
                        <div className="mb-2">
                          <strong>Allergies:</strong> 
                          <span className={`ms-2 ${selectedPatient.allergies === 'None known' ? 'text-success' : 'text-danger'}`}>
                            {selectedPatient.allergies}
                          </span>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Card className="border-info">
                  <Card.Header className="bg-info text-white">
                    <h6 className="mb-0">
                      <i className="fas fa-history me-2"></i>
                      Recent Activity
                    </h6>
                  </Card.Header>
                  <Card.Body>
                    <div className="timeline">
                      <div className="d-flex mb-3">
                        <div className="bg-primary rounded-circle me-3 d-flex align-items-center justify-content-center text-white"
                             style={{ width: '30px', height: '30px', fontSize: '12px' }}>
                          <i className="fas fa-calendar"></i>
                        </div>
                        <div>
                          <div className="fw-bold">Last Appointment</div>
                          <div className="text-muted small">{selectedPatient.lastVisit} - Follow-up consultation</div>
                        </div>
                      </div>
                      <div className="d-flex mb-3">
                        <div className="bg-success rounded-circle me-3 d-flex align-items-center justify-content-center text-white"
                             style={{ width: '30px', height: '30px', fontSize: '12px' }}>
                          <i className="fas fa-vial"></i>
                        </div>
                        <div>
                          <div className="fw-bold">Lab Results</div>
                          <div className="text-muted small">Blood work completed - Normal ranges</div>
                        </div>
                      </div>
                      <div className="d-flex">
                        <div className="bg-warning rounded-circle me-3 d-flex align-items-center justify-content-center text-white"
                             style={{ width: '30px', height: '30px', fontSize: '12px' }}>
                          <i className="fas fa-prescription"></i>
                        </div>
                        <div>
                          <div className="fw-bold">Prescription</div>
                          <div className="text-muted small">Medication updated for {selectedPatient.condition}</div>
                        </div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-primary">
              <i className="fas fa-edit me-2"></i>
              Edit Patient
            </Button>
            <Button variant="outline-success">
              <i className="fas fa-prescription me-2"></i>
              Prescribe
            </Button>
            <Button variant="primary">
              <i className="fas fa-notes-medical me-2"></i>
              Add Notes
            </Button>
            <Button variant="secondary" onClick={() => setShowPatientDetailsModal(false)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </div>
  );
};

export default DoctorDashboard;
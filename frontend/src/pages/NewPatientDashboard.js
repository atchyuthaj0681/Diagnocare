import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Modal, Form, Alert, Badge, Tabs, Tab } from 'react-bootstrap';
import { Calendar, Clock, User, FileText, Plus, Edit, Trash, Eye } from 'lucide-react';
import AuthService, { API } from '../services/authService';

const NewPatientDashboard = () => {
  const [activeTab, setActiveTab] = useState('appointments');
  const [currentUser, setCurrentUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [tests, setTests] = useState([]);
  const [testReports, setTestReports] = useState([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [upcomingTests, setUpcomingTests] = useState([]);
  
  // Modals
  const [showBookAppointmentModal, setShowBookAppointmentModal] = useState(false);
  const [showBookTestModal, setShowBookTestModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  
  // Forms
  const [appointmentForm, setAppointmentForm] = useState({
    doctorSpecialty: '',
    appointmentType: '',
    preferredDate: '',
    preferredTime: '',
    reasonForVisit: ''
  });
  
  const [testForm, setTestForm] = useState({
    testName: '',
    testCategory: '',
    preferredDate: '',
    preferredTime: '',
    collectionType: 'LAB_VISIT',
    homeAddress: '',
    specialInstructions: ''
  });
  
  const [editingItem, setEditingItem] = useState(null);
  const [editType, setEditType] = useState(''); // 'appointment' or 'test'
  const [viewingItem, setViewingItem] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadUserData();
    loadAppointments();
    loadTests();
    loadTestReports();
  }, []);

  const loadUserData = async () => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  };

  const loadAppointments = async () => {
    try {
      const user = AuthService.getCurrentUser();
      if (user) {
        const response = await API.get(`/api/patient/${user.id}/appointments`);
        const allAppointments = response.data || [];
        setAppointments(allAppointments);
        
        // Filter upcoming appointments
        const upcoming = allAppointments.filter(apt => 
          new Date(apt.appointmentDate) > new Date() && 
          apt.status !== 'CANCELLED'
        );
        setUpcomingAppointments(upcoming);
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
      setAppointments([]);
    }
  };

  const loadTests = async () => {
    try {
      const response = await API.get('/api/test-bookings/my-bookings');
      const allTests = response.data || [];
      setTests(allTests);
      
      // Filter upcoming tests
      const upcoming = allTests.filter(test => 
        new Date(test.appointmentDate) > new Date() && 
        test.status !== 'CANCELLED'
      );
      setUpcomingTests(upcoming);
    } catch (error) {
      console.error('Error loading tests:', error);
      setTests([]);
    }
  };

  const loadTestReports = async () => {
    try {
      const completedTests = tests.filter(test => test.status === 'COMPLETED');
      setTestReports(completedTests);
    } catch (error) {
      console.error('Error loading test reports:', error);
      setTestReports([]);
    }
  };

  // Book Appointment
  const handleBookAppointment = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const user = AuthService.getCurrentUser();
      
      // Check if user is authenticated
      if (!user || !user.id) {
        setMessage({ type: 'error', text: 'You must be logged in to book an appointment.' });
        setIsLoading(false);
        return;
      }

      const appointmentDateTime = `${appointmentForm.preferredDate}T${appointmentForm.preferredTime}:00`;
      
      const appointmentData = {
        patient: { id: user.id },
        doctor: { id: 1 },
        appointmentDate: appointmentDateTime,
        status: 'SCHEDULED',
        appointmentType: appointmentForm.appointmentType,
        symptoms: appointmentForm.reasonForVisit,
        notes: `Preferred specialty: ${appointmentForm.doctorSpecialty}`
      };

      await API.post('/api/appointments', appointmentData);
      setMessage({ type: 'success', text: 'Appointment booked successfully!' });
      setShowBookAppointmentModal(false);
      resetAppointmentForm();
      loadAppointments();
    } catch (error) {
      console.error('Appointment booking error:', error);
      const errorMessage = error.response?.data?.message || error.response?.data || 'Failed to book appointment. Please try again.';
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  // Book Test
  const handleBookTest = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const user = AuthService.getCurrentUser();
      
      // Check if user is authenticated
      if (!user || !user.id) {
        setMessage({ type: 'error', text: 'You must be logged in to book a test.' });
        setIsLoading(false);
        return;
      }
      
      const testBookingData = {
        testName: testForm.testName,
        testCategory: testForm.testCategory,
        appointmentDate: testForm.preferredDate,
        appointmentTime: testForm.preferredTime,
        collectionType: testForm.collectionType,
        homeAddress: testForm.homeAddress,
        specialInstructions: testForm.specialInstructions,
        patientEmail: user.email,
        patientName: `${user.firstName} ${user.lastName}`,
        patientPhone: user.phoneNumber || '',
        patientAge: user.dateOfBirth ? calculateAge(user.dateOfBirth) : null,
        patientGender: user.gender || 'MALE',
        status: 'PENDING'
      };

      await API.post('/api/test-bookings', testBookingData);
      setMessage({ type: 'success', text: 'Test booked successfully!' });
      setShowBookTestModal(false);
      resetTestForm();
      loadTests();
    } catch (error) {
      console.error('Test booking error:', error);
      const errorMessage = error.response?.data?.message || error.response?.data || 'Failed to book test. Please try again.';
      setMessage({ type: 'error', text: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  // Edit Appointment/Test
  const handleEdit = (item, type) => {
    setEditingItem(item);
    setEditType(type);
    
    if (type === 'appointment') {
      setAppointmentForm({
        doctorSpecialty: item.notes?.replace('Preferred specialty: ', '') || '',
        appointmentType: item.appointmentType || '',
        preferredDate: item.appointmentDate ? item.appointmentDate.split('T')[0] : '',
        preferredTime: item.appointmentDate ? item.appointmentDate.split('T')[1]?.substring(0, 5) : '',
        reasonForVisit: item.symptoms || ''
      });
    } else {
      setTestForm({
        testName: item.testName || '',
        testCategory: item.testCategory || '',
        preferredDate: item.appointmentDate ? item.appointmentDate.split('T')[0] : '',
        preferredTime: item.appointmentTime || '',
        collectionType: item.collectionType || 'LAB_VISIT',
        homeAddress: item.homeAddress || '',
        specialInstructions: item.specialInstructions || ''
      });
    }
    
    setShowEditModal(true);
  };

  // Update Appointment/Test
  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (editType === 'appointment') {
        const appointmentDateTime = `${appointmentForm.preferredDate}T${appointmentForm.preferredTime}:00`;
        const updateData = {
          ...editingItem,
          appointmentDate: appointmentDateTime,
          appointmentType: appointmentForm.appointmentType,
          symptoms: appointmentForm.reasonForVisit,
          notes: `Preferred specialty: ${appointmentForm.doctorSpecialty}`
        };
        
        await API.put(`/api/appointments/${editingItem.id}`, updateData);
        setMessage({ type: 'success', text: 'Appointment updated successfully!' });
        loadAppointments();
      } else {
        const updateData = {
          ...editingItem,
          testName: testForm.testName,
          testCategory: testForm.testCategory,
          appointmentDate: testForm.preferredDate,
          appointmentTime: testForm.preferredTime,
          collectionType: testForm.collectionType,
          homeAddress: testForm.homeAddress,
          specialInstructions: testForm.specialInstructions
        };
        
        await API.put(`/api/test-bookings/${editingItem.id}`, updateData);
        setMessage({ type: 'success', text: 'Test booking updated successfully!' });
        loadTests();
      }
      
      setShowEditModal(false);
      setEditingItem(null);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  // Cancel Appointment/Test
  const handleCancel = async (id, type) => {
    if (window.confirm(`Are you sure you want to cancel this ${type}?`)) {
      try {
        if (type === 'appointment') {
          await API.delete(`/api/appointments/${id}`);
          setMessage({ type: 'success', text: 'Appointment cancelled successfully!' });
          loadAppointments();
        } else {
          await API.delete(`/api/test-bookings/${id}`);
          setMessage({ type: 'success', text: 'Test booking cancelled successfully!' });
          loadTests();
        }
      } catch (error) {
        setMessage({ type: 'error', text: 'Failed to cancel. Please try again.' });
      }
    }
  };

  // View Details
  const handleView = (item) => {
    setViewingItem(item);
    setShowViewModal(true);
  };

  // Helper functions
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

  const resetAppointmentForm = () => {
    setAppointmentForm({
      doctorSpecialty: '',
      appointmentType: '',
      preferredDate: '',
      preferredTime: '',
      reasonForVisit: ''
    });
  };

  const resetTestForm = () => {
    setTestForm({
      testName: '',
      testCategory: '',
      preferredDate: '',
      preferredTime: '',
      collectionType: 'LAB_VISIT',
      homeAddress: '',
      specialInstructions: ''
    });
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      'SCHEDULED': 'primary',
      'CONFIRMED': 'success',
      'COMPLETED': 'success',
      'CANCELLED': 'danger',
      'PENDING': 'warning'
    };
    return <Badge bg={statusColors[status] || 'secondary'}>{status}</Badge>;
  };

  return (
    <Container fluid className="p-4">
      <Row className="mb-4">
        <Col>
          <h2>
            <User className="me-2" />
            Patient Dashboard
          </h2>
          <p className="text-muted">Welcome back, {currentUser?.firstName || 'Patient'}!</p>
        </Col>
      </Row>

      {message.text && (
        <Alert variant={message.type === 'success' ? 'success' : 'danger'} className="mb-4">
          {message.text}
        </Alert>
      )}

      {/* Quick Stats */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Calendar size={24} className="text-primary mb-2" />
              <h5>{upcomingAppointments.length}</h5>
              <small className="text-muted">Upcoming Appointments</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <FileText size={24} className="text-success mb-2" />
              <h5>{upcomingTests.length}</h5>
              <small className="text-muted">Upcoming Tests</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Clock size={24} className="text-info mb-2" />
              <h5>{appointments.length}</h5>
              <small className="text-muted">Total Appointments</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <FileText size={24} className="text-warning mb-2" />
              <h5>{testReports.length}</h5>
              <small className="text-muted">Test Reports</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Main Content Tabs */}
      <Card>
        <Card.Body>
          <Tabs activeKey={activeTab} onSelect={setActiveTab} className="mb-3">
            <Tab eventKey="appointments" title="Appointments">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5>Appointment Management</h5>
                <Button 
                  variant="primary" 
                  onClick={() => setShowBookAppointmentModal(true)}
                >
                  <Plus size={16} className="me-1" />
                  Book Appointment
                </Button>
              </div>
              
              <Table responsive striped hover>
                <thead>
                  <tr>
                    <th>Date & Time</th>
                    <th>Doctor/Specialty</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td>
                        {new Date(appointment.appointmentDate).toLocaleDateString()}<br/>
                        <small className="text-muted">
                          {new Date(appointment.appointmentDate).toLocaleTimeString()}
                        </small>
                      </td>
                      <td>
                        <strong>Dr. {appointment.doctor?.firstName || 'TBD'}</strong><br/>
                        <small className="text-muted">
                          {appointment.notes?.replace('Preferred specialty: ', '') || 'General'}
                        </small>
                      </td>
                      <td>{appointment.appointmentType}</td>
                      <td>{getStatusBadge(appointment.status)}</td>
                      <td>
                        <Button size="sm" variant="outline-info" onClick={() => handleView(appointment)} className="me-1">
                          <Eye size={14} />
                        </Button>
                        <Button size="sm" variant="outline-warning" onClick={() => handleEdit(appointment, 'appointment')} className="me-1">
                          <Edit size={14} />
                        </Button>
                        <Button size="sm" variant="outline-danger" onClick={() => handleCancel(appointment.id, 'appointment')}>
                          <Trash size={14} />
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {appointments.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center text-muted">
                        No appointments found. Book your first appointment!
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Tab>

            <Tab eventKey="tests" title="Tests">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5>Test Management</h5>
                <Button 
                  variant="success" 
                  onClick={() => setShowBookTestModal(true)}
                >
                  <Plus size={16} className="me-1" />
                  Book Test
                </Button>
              </div>
              
              <Table responsive striped hover>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Test Name</th>
                    <th>Category</th>
                    <th>Collection Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tests.map((test) => (
                    <tr key={test.id}>
                      <td>
                        {new Date(test.appointmentDate).toLocaleDateString()}<br/>
                        <small className="text-muted">
                          {test.appointmentTime}
                        </small>
                      </td>
                      <td><strong>{test.testName}</strong></td>
                      <td>{test.testCategory}</td>
                      <td>
                        <Badge bg={test.collectionType === 'HOME_COLLECTION' ? 'info' : 'secondary'}>
                          {test.collectionType?.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td>{getStatusBadge(test.status)}</td>
                      <td>
                        <Button size="sm" variant="outline-info" onClick={() => handleView(test)} className="me-1">
                          <Eye size={14} />
                        </Button>
                        <Button size="sm" variant="outline-warning" onClick={() => handleEdit(test, 'test')} className="me-1">
                          <Edit size={14} />
                        </Button>
                        <Button size="sm" variant="outline-danger" onClick={() => handleCancel(test.id, 'test')}>
                          <Trash size={14} />
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {tests.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center text-muted">
                        No tests found. Book your first test!
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Tab>

            <Tab eventKey="reports" title="Test Reports">
              <h5 className="mb-3">Test Reports</h5>
              
              <Table responsive striped hover>
                <thead>
                  <tr>
                    <th>Test Date</th>
                    <th>Test Name</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {testReports.map((report) => (
                    <tr key={report.id}>
                      <td>{new Date(report.appointmentDate).toLocaleDateString()}</td>
                      <td><strong>{report.testName}</strong></td>
                      <td>{getStatusBadge(report.status)}</td>
                      <td>
                        <Button size="sm" variant="outline-primary">
                          Download Report
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {testReports.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center text-muted">
                        No completed tests found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Tab>
          </Tabs>
        </Card.Body>
      </Card>

      {/* Book Appointment Modal */}
      <Modal show={showBookAppointmentModal} onHide={() => setShowBookAppointmentModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Book New Appointment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleBookAppointment}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Doctor/Specialty</Form.Label>
                  <Form.Select 
                    name="doctorSpecialty"
                    value={appointmentForm.doctorSpecialty}
                    onChange={(e) => setAppointmentForm({...appointmentForm, doctorSpecialty: e.target.value})}
                    required
                  >
                    <option value="">Select specialty</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="General Medicine">General Medicine</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="Orthopedic">Orthopedic</option>
                    <option value="Pediatrics">Pediatrics</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Appointment Type</Form.Label>
                  <Form.Select 
                    name="appointmentType"
                    value={appointmentForm.appointmentType}
                    onChange={(e) => setAppointmentForm({...appointmentForm, appointmentType: e.target.value})}
                    required
                  >
                    <option value="">Select type</option>
                    <option value="Consultation">Consultation</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Routine Checkup">Routine Checkup</option>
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
                    onChange={(e) => setAppointmentForm({...appointmentForm, preferredDate: e.target.value})}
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
                    onChange={(e) => setAppointmentForm({...appointmentForm, preferredTime: e.target.value})}
                    required
                  >
                    <option value="">Select time</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="16:00">04:00 PM</option>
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
                onChange={(e) => setAppointmentForm({...appointmentForm, reasonForVisit: e.target.value})}
                placeholder="Describe your symptoms or reason for visit"
                required
              />
            </Form.Group>
            <div className="d-flex justify-content-end">
              <Button variant="secondary" onClick={() => setShowBookAppointmentModal(false)} className="me-2">
                Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={isLoading}>
                {isLoading ? 'Booking...' : 'Book Appointment'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Book Test Modal */}
      <Modal show={showBookTestModal} onHide={() => setShowBookTestModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Book New Test</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleBookTest}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Test Name</Form.Label>
                  <Form.Select 
                    name="testName"
                    value={testForm.testName}
                    onChange={(e) => setTestForm({...testForm, testName: e.target.value})}
                    required
                  >
                    <option value="">Select test</option>
                    <option value="Blood Test">Blood Test</option>
                    <option value="X-Ray">X-Ray</option>
                    <option value="MRI">MRI</option>
                    <option value="CT Scan">CT Scan</option>
                    <option value="Ultrasound">Ultrasound</option>
                    <option value="ECG">ECG</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Test Category</Form.Label>
                  <Form.Select 
                    name="testCategory"
                    value={testForm.testCategory}
                    onChange={(e) => setTestForm({...testForm, testCategory: e.target.value})}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Diagnostic">Diagnostic</option>
                    <option value="Pathology">Pathology</option>
                    <option value="Radiology">Radiology</option>
                    <option value="Cardiology">Cardiology</option>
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
                    value={testForm.preferredDate}
                    onChange={(e) => setTestForm({...testForm, preferredDate: e.target.value})}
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
                    value={testForm.preferredTime}
                    onChange={(e) => setTestForm({...testForm, preferredTime: e.target.value})}
                    required
                  >
                    <option value="">Select time</option>
                    <option value="08:00">08:00 AM</option>
                    <option value="09:00">09:00 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Collection Type</Form.Label>
              <Form.Select 
                name="collectionType"
                value={testForm.collectionType}
                onChange={(e) => setTestForm({...testForm, collectionType: e.target.value})}
                required
              >
                <option value="LAB_VISIT">Lab Visit</option>
                <option value="HOME_COLLECTION">Home Collection</option>
              </Form.Select>
            </Form.Group>
            {testForm.collectionType === 'HOME_COLLECTION' && (
              <Form.Group className="mb-3">
                <Form.Label>Home Address</Form.Label>
                <Form.Control 
                  as="textarea"
                  rows={2}
                  name="homeAddress"
                  value={testForm.homeAddress}
                  onChange={(e) => setTestForm({...testForm, homeAddress: e.target.value})}
                  placeholder="Enter your complete address"
                  required
                />
              </Form.Group>
            )}
            <Form.Group className="mb-3">
              <Form.Label>Special Instructions</Form.Label>
              <Form.Control 
                as="textarea"
                rows={2}
                name="specialInstructions"
                value={testForm.specialInstructions}
                onChange={(e) => setTestForm({...testForm, specialInstructions: e.target.value})}
                placeholder="Any special instructions or requirements"
              />
            </Form.Group>
            <div className="d-flex justify-content-end">
              <Button variant="secondary" onClick={() => setShowBookTestModal(false)} className="me-2">
                Cancel
              </Button>
              <Button type="submit" variant="success" disabled={isLoading}>
                {isLoading ? 'Booking...' : 'Book Test'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit {editType === 'appointment' ? 'Appointment' : 'Test'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleUpdate}>
            {editType === 'appointment' ? (
              <>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Doctor/Specialty</Form.Label>
                      <Form.Select 
                        value={appointmentForm.doctorSpecialty}
                        onChange={(e) => setAppointmentForm({...appointmentForm, doctorSpecialty: e.target.value})}
                        required
                      >
                        <option value="">Select specialty</option>
                        <option value="Cardiology">Cardiology</option>
                        <option value="General Medicine">General Medicine</option>
                        <option value="Dermatology">Dermatology</option>
                        <option value="Orthopedic">Orthopedic</option>
                        <option value="Pediatrics">Pediatrics</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Appointment Type</Form.Label>
                      <Form.Select 
                        value={appointmentForm.appointmentType}
                        onChange={(e) => setAppointmentForm({...appointmentForm, appointmentType: e.target.value})}
                        required
                      >
                        <option value="">Select type</option>
                        <option value="Consultation">Consultation</option>
                        <option value="Follow-up">Follow-up</option>
                        <option value="Emergency">Emergency</option>
                        <option value="Routine Checkup">Routine Checkup</option>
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
                        value={appointmentForm.preferredDate}
                        onChange={(e) => setAppointmentForm({...appointmentForm, preferredDate: e.target.value})}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Preferred Time</Form.Label>
                      <Form.Select 
                        value={appointmentForm.preferredTime}
                        onChange={(e) => setAppointmentForm({...appointmentForm, preferredTime: e.target.value})}
                        required
                      >
                        <option value="">Select time</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="15:00">03:00 PM</option>
                        <option value="16:00">04:00 PM</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Reason for Visit</Form.Label>
                  <Form.Control 
                    as="textarea"
                    rows={3}
                    value={appointmentForm.reasonForVisit}
                    onChange={(e) => setAppointmentForm({...appointmentForm, reasonForVisit: e.target.value})}
                    required
                  />
                </Form.Group>
              </>
            ) : (
              <>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Test Name</Form.Label>
                      <Form.Select 
                        value={testForm.testName}
                        onChange={(e) => setTestForm({...testForm, testName: e.target.value})}
                        required
                      >
                        <option value="">Select test</option>
                        <option value="Blood Test">Blood Test</option>
                        <option value="X-Ray">X-Ray</option>
                        <option value="MRI">MRI</option>
                        <option value="CT Scan">CT Scan</option>
                        <option value="Ultrasound">Ultrasound</option>
                        <option value="ECG">ECG</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Test Category</Form.Label>
                      <Form.Select 
                        value={testForm.testCategory}
                        onChange={(e) => setTestForm({...testForm, testCategory: e.target.value})}
                        required
                      >
                        <option value="">Select category</option>
                        <option value="Diagnostic">Diagnostic</option>
                        <option value="Pathology">Pathology</option>
                        <option value="Radiology">Radiology</option>
                        <option value="Cardiology">Cardiology</option>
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
                        value={testForm.preferredDate}
                        onChange={(e) => setTestForm({...testForm, preferredDate: e.target.value})}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Preferred Time</Form.Label>
                      <Form.Select 
                        value={testForm.preferredTime}
                        onChange={(e) => setTestForm({...testForm, preferredTime: e.target.value})}
                        required
                      >
                        <option value="">Select time</option>
                        <option value="08:00">08:00 AM</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="15:00">03:00 PM</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Collection Type</Form.Label>
                  <Form.Select 
                    value={testForm.collectionType}
                    onChange={(e) => setTestForm({...testForm, collectionType: e.target.value})}
                    required
                  >
                    <option value="LAB_VISIT">Lab Visit</option>
                    <option value="HOME_COLLECTION">Home Collection</option>
                  </Form.Select>
                </Form.Group>
                {testForm.collectionType === 'HOME_COLLECTION' && (
                  <Form.Group className="mb-3">
                    <Form.Label>Home Address</Form.Label>
                    <Form.Control 
                      as="textarea"
                      rows={2}
                      value={testForm.homeAddress}
                      onChange={(e) => setTestForm({...testForm, homeAddress: e.target.value})}
                      required
                    />
                  </Form.Group>
                )}
                <Form.Group className="mb-3">
                  <Form.Label>Special Instructions</Form.Label>
                  <Form.Control 
                    as="textarea"
                    rows={2}
                    value={testForm.specialInstructions}
                    onChange={(e) => setTestForm({...testForm, specialInstructions: e.target.value})}
                  />
                </Form.Group>
              </>
            )}
            <div className="d-flex justify-content-end">
              <Button variant="secondary" onClick={() => setShowEditModal(false)} className="me-2">
                Cancel
              </Button>
              <Button type="submit" variant="primary" disabled={isLoading}>
                {isLoading ? 'Updating...' : 'Update'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* View Details Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewingItem && (
            <div>
              <h6>Basic Information</h6>
              <p><strong>ID:</strong> {viewingItem.id}</p>
              <p><strong>Date:</strong> {new Date(viewingItem.appointmentDate).toLocaleString()}</p>
              <p><strong>Status:</strong> {getStatusBadge(viewingItem.status)}</p>
              
              {viewingItem.testName ? (
                <>
                  <p><strong>Test Name:</strong> {viewingItem.testName}</p>
                  <p><strong>Category:</strong> {viewingItem.testCategory}</p>
                  <p><strong>Collection Type:</strong> {viewingItem.collectionType}</p>
                  {viewingItem.homeAddress && <p><strong>Address:</strong> {viewingItem.homeAddress}</p>}
                  {viewingItem.specialInstructions && <p><strong>Instructions:</strong> {viewingItem.specialInstructions}</p>}
                </>
              ) : (
                <>
                  <p><strong>Doctor:</strong> Dr. {viewingItem.doctor?.firstName || 'TBD'}</p>
                  <p><strong>Type:</strong> {viewingItem.appointmentType}</p>
                  <p><strong>Symptoms:</strong> {viewingItem.symptoms}</p>
                  <p><strong>Notes:</strong> {viewingItem.notes}</p>
                </>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default NewPatientDashboard;
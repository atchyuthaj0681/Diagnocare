import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Modal, Form, Alert, Badge, Tabs, Tab, ButtonGroup } from 'react-bootstrap';
import { Calendar, Users, FileText, CheckCircle, XCircle, Edit, Eye, Clock } from 'lucide-react';
import AuthService, { API } from '../services/authService';

const NewDoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState('appointments');
  const [currentUser, setCurrentUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [tests, setTests] = useState([]);
  const [patients, setPatients] = useState([]);
  
  // Modals
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  
  // Forms and state
  const [viewingItem, setViewingItem] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [editType, setEditType] = useState(''); // 'appointment' or 'test'
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isLoading, setIsLoading] = useState(false);
  
  const [editForm, setEditForm] = useState({
    status: '',
    notes: '',
    diagnosis: '',
    prescription: ''
  });

  useEffect(() => {
    loadUserData();
    loadAppointments();
    loadTests();
    loadPatients();
  }, []);

  const loadUserData = async () => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  };

  const loadAppointments = async () => {
    try {
      const response = await API.get('/api/appointments');
      setAppointments(response.data || []);
    } catch (error) {
      console.error('Error loading appointments:', error);
      setAppointments([]);
    }
  };

  const loadTests = async () => {
    try {
      const response = await API.get('/api/test-bookings');
      setTests(response.data || []);
    } catch (error) {
      console.error('Error loading tests:', error);
      setTests([]);
    }
  };

  const loadPatients = async () => {
    try {
      const response = await API.get('/api/users/patients');
      console.log('Patients response:', response.data);
      setPatients(response.data || []);
    } catch (error) {
      console.error('Error loading patients:', error);
      console.error('Error details:', error.response?.data);
      setPatients([]);
    }
  };

  // Approve/Reject Appointment
  const handleAppointmentAction = async (id, action) => {
    try {
      setIsLoading(true);
      const status = action === 'approve' ? 'CONFIRMED' : 'CANCELLED';
      
      await API.put(`/api/appointments/${id}/status?status=${status}`);
      
      setMessage({ 
        type: 'success', 
        text: `Appointment ${action}d successfully!` 
      });
      
      loadAppointments();
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: `Failed to ${action} appointment. Please try again.` 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Approve/Reject Test
  const handleTestAction = async (id, action) => {
    try {
      setIsLoading(true);
      const status = action === 'approve' ? 'CONFIRMED' : 'CANCELLED';
      
      await API.put(`/api/test-bookings/${id}/status?status=${status}`);
      
      setMessage({ 
        type: 'success', 
        text: `Test ${action}d successfully!` 
      });
      
      loadTests();
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: `Failed to ${action} test. Please try again.` 
      });
    } finally {
      setIsLoading(false);
    }
  };

  // View Details
  const handleView = (item, type) => {
    setViewingItem(item);
    setShowViewModal(true);
  };

  // Edit Item
  const handleEdit = (item, type) => {
    setEditingItem(item);
    setEditType(type);
    
    setEditForm({
      status: item.status || '',
      notes: item.notes || '',
      diagnosis: item.diagnosis || '',
      prescription: item.prescription || ''
    });
    
    setShowEditModal(true);
  };

  // Update Item
  const handleUpdate = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const updateData = {
        ...editingItem,
        status: editForm.status,
        notes: editForm.notes,
        diagnosis: editForm.diagnosis,
        prescription: editForm.prescription
      };
      
      if (editType === 'appointment') {
        await API.put(`/api/appointments/${editingItem.id}`, updateData);
        setMessage({ type: 'success', text: 'Appointment updated successfully!' });
        loadAppointments();
      } else {
        await API.put(`/api/test-bookings/${editingItem.id}`, updateData);
        setMessage({ type: 'success', text: 'Test updated successfully!' });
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

  // Delete Item
  const handleDelete = async (id, type) => {
    if (window.confirm(`Are you sure you want to delete this ${type}?`)) {
      try {
        if (type === 'appointment') {
          await API.delete(`/api/appointments/${id}`);
          setMessage({ type: 'success', text: 'Appointment deleted successfully!' });
          loadAppointments();
        } else {
          await API.delete(`/api/test-bookings/${id}`);
          setMessage({ type: 'success', text: 'Test deleted successfully!' });
          loadTests();
        }
      } catch (error) {
        setMessage({ type: 'error', text: 'Failed to delete. Please try again.' });
      }
    }
  };

  // Mark as Complete
  const handleComplete = async (id, type) => {
    try {
      setIsLoading(true);
      
      if (type === 'appointment') {
        await API.put(`/api/appointments/${id}/status?status=COMPLETED`);
        setMessage({ type: 'success', text: 'Appointment marked as completed!' });
        loadAppointments();
      } else {
        await API.put(`/api/test-bookings/${id}/status?status=COMPLETED`);
        setMessage({ type: 'success', text: 'Test marked as completed!' });
        loadTests();
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update status. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      'SCHEDULED': 'warning',
      'CONFIRMED': 'primary',
      'COMPLETED': 'success',
      'CANCELLED': 'danger',
      'PENDING': 'secondary'
    };
    return <Badge bg={statusColors[status] || 'secondary'}>{status}</Badge>;
  };

  const getPriorityBadge = (appointmentType) => {
    const isEmergency = appointmentType === 'Emergency';
    return isEmergency ? <Badge bg="danger">URGENT</Badge> : null;
  };

  // Stats calculations
  const todayAppointments = appointments.filter(apt => 
    new Date(apt.appointmentDate).toDateString() === new Date().toDateString()
  );
  
  const pendingAppointments = appointments.filter(apt => apt.status === 'SCHEDULED');
  const pendingTests = tests.filter(test => test.status === 'PENDING' || test.status === 'SCHEDULED');
  const totalPatients = patients.length;

  return (
    <Container fluid className="p-4">
      <Row className="mb-4">
        <Col>
          <h2>
            <Users className="me-2" />
            Doctor Dashboard
          </h2>
          <p className="text-muted">Welcome, Dr. {currentUser?.firstName || 'Doctor'}!</p>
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
              <h5>{todayAppointments.length}</h5>
              <small className="text-muted">Today's Appointments</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Clock size={24} className="text-warning mb-2" />
              <h5>{pendingAppointments.length}</h5>
              <small className="text-muted">Pending Appointments</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <FileText size={24} className="text-info mb-2" />
              <h5>{pendingTests.length}</h5>
              <small className="text-muted">Pending Tests</small>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Users size={24} className="text-success mb-2" />
              <h5>{totalPatients}</h5>
              <small className="text-muted">Total Patients</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Main Content Tabs */}
      <Card>
        <Card.Body>
          <Tabs activeKey={activeTab} onSelect={setActiveTab} className="mb-3">
            <Tab eventKey="appointments" title="Patient Appointments">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5>Patient Appointments Management</h5>
                <Badge bg="info">{appointments.length} Total</Badge>
              </div>
              
              <Table responsive striped hover>
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date & Time</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Symptoms</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td>
                        <div>
                          <strong>{appointment.patient?.firstName} {appointment.patient?.lastName}</strong>
                          <br />
                          <small className="text-muted">{appointment.patient?.email}</small>
                        </div>
                      </td>
                      <td>
                        <div>
                          {new Date(appointment.appointmentDate).toLocaleDateString()}
                          <br />
                          <small className="text-muted">
                            {new Date(appointment.appointmentDate).toLocaleTimeString()}
                          </small>
                        </div>
                      </td>
                      <td>
                        <div>
                          {appointment.appointmentType}
                          <br />
                          {getPriorityBadge(appointment.appointmentType)}
                        </div>
                      </td>
                      <td>{getStatusBadge(appointment.status)}</td>
                      <td>
                        <small>{appointment.symptoms || 'Not specified'}</small>
                      </td>
                      <td>
                        <ButtonGroup size="sm">
                          <Button variant="outline-info" onClick={() => handleView(appointment, 'appointment')}>
                            <Eye size={14} />
                          </Button>
                          <Button variant="outline-warning" onClick={() => handleEdit(appointment, 'appointment')}>
                            <Edit size={14} />
                          </Button>
                          {appointment.status === 'SCHEDULED' && (
                            <>
                              <Button 
                                variant="outline-success" 
                                onClick={() => handleAppointmentAction(appointment.id, 'approve')}
                                disabled={isLoading}
                              >
                                <CheckCircle size={14} />
                              </Button>
                              <Button 
                                variant="outline-danger" 
                                onClick={() => handleAppointmentAction(appointment.id, 'reject')}
                                disabled={isLoading}
                              >
                                <XCircle size={14} />
                              </Button>
                            </>
                          )}
                          {appointment.status === 'CONFIRMED' && (
                            <Button 
                              variant="outline-primary" 
                              onClick={() => handleComplete(appointment.id, 'appointment')}
                              disabled={isLoading}
                            >
                              Complete
                            </Button>
                          )}
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))}
                  {appointments.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center text-muted">
                        No appointments found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Tab>

            <Tab eventKey="tests" title="Patient Tests">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5>Patient Tests Management</h5>
                <Badge bg="info">{tests.length} Total</Badge>
              </div>
              
              <Table responsive striped hover>
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Test Details</th>
                    <th>Date & Time</th>
                    <th>Collection</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tests.map((test) => (
                    <tr key={test.id}>
                      <td>
                        <div>
                          <strong>{test.patientName}</strong>
                          <br />
                          <small className="text-muted">{test.patientEmail}</small>
                          <br />
                          <small className="text-muted">
                            {test.patientAge} yrs, {test.patientGender}
                          </small>
                        </div>
                      </td>
                      <td>
                        <div>
                          <strong>{test.testName}</strong>
                          <br />
                          <Badge bg="secondary" className="me-1">{test.testCategory}</Badge>
                        </div>
                      </td>
                      <td>
                        <div>
                          {new Date(test.appointmentDate).toLocaleDateString()}
                          <br />
                          <small className="text-muted">{test.appointmentTime}</small>
                        </div>
                      </td>
                      <td>
                        <Badge bg={test.collectionType === 'HOME_COLLECTION' ? 'info' : 'secondary'}>
                          {test.collectionType?.replace('_', ' ')}
                        </Badge>
                      </td>
                      <td>{getStatusBadge(test.status)}</td>
                      <td>
                        <ButtonGroup size="sm">
                          <Button variant="outline-info" onClick={() => handleView(test, 'test')}>
                            <Eye size={14} />
                          </Button>
                          <Button variant="outline-warning" onClick={() => handleEdit(test, 'test')}>
                            <Edit size={14} />
                          </Button>
                          {(test.status === 'PENDING' || test.status === 'SCHEDULED') && (
                            <>
                              <Button 
                                variant="outline-success" 
                                onClick={() => handleTestAction(test.id, 'approve')}
                                disabled={isLoading}
                              >
                                <CheckCircle size={14} />
                              </Button>
                              <Button 
                                variant="outline-danger" 
                                onClick={() => handleTestAction(test.id, 'reject')}
                                disabled={isLoading}
                              >
                                <XCircle size={14} />
                              </Button>
                            </>
                          )}
                          {test.status === 'CONFIRMED' && (
                            <Button 
                              variant="outline-primary" 
                              onClick={() => handleComplete(test.id, 'test')}
                              disabled={isLoading}
                            >
                              Complete
                            </Button>
                          )}
                        </ButtonGroup>
                      </td>
                    </tr>
                  ))}
                  {tests.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center text-muted">
                        No tests found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Tab>

            <Tab eventKey="patients" title="Patients">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5>Registered Patients</h5>
                <Badge bg="info">{patients.length} Total</Badge>
              </div>
              
              <Table responsive striped hover>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Registration Date</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr key={patient.id}>
                      <td><strong>{patient.user?.firstName} {patient.user?.lastName}</strong></td>
                      <td>{patient.user?.email}</td>
                      <td>{patient.user?.phoneNumber || 'Not provided'}</td>
                      <td>{patient.user?.dateOfBirth ? new Date().getFullYear() - new Date(patient.user.dateOfBirth).getFullYear() : 'N/A'}</td>
                      <td>{patient.user?.gender || 'Not specified'}</td>
                      <td>{new Date(patient.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {patients.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center text-muted">
                        No patients found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </Tab>
          </Tabs>
        </Card.Body>
      </Card>

      {/* View Details Modal */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {viewingItem && (
            <div>
              <Row>
                <Col md={6}>
                  <h6>Basic Information</h6>
                  <p><strong>ID:</strong> {viewingItem.id}</p>
                  <p><strong>Date:</strong> {new Date(viewingItem.appointmentDate).toLocaleString()}</p>
                  <p><strong>Status:</strong> {getStatusBadge(viewingItem.status)}</p>
                </Col>
                <Col md={6}>
                  <h6>Patient Information</h6>
                  {viewingItem.patient ? (
                    <>
                      <p><strong>Name:</strong> {viewingItem.patient.firstName} {viewingItem.patient.lastName}</p>
                      <p><strong>Email:</strong> {viewingItem.patient.email}</p>
                      <p><strong>Phone:</strong> {viewingItem.patient.phoneNumber || 'Not provided'}</p>
                    </>
                  ) : (
                    <>
                      <p><strong>Name:</strong> {viewingItem.patientName}</p>
                      <p><strong>Email:</strong> {viewingItem.patientEmail}</p>
                      <p><strong>Phone:</strong> {viewingItem.patientPhone}</p>
                      <p><strong>Age:</strong> {viewingItem.patientAge}</p>
                      <p><strong>Gender:</strong> {viewingItem.patientGender}</p>
                    </>
                  )}
                </Col>
              </Row>
              
              <hr />
              
              {viewingItem.testName ? (
                <>
                  <h6>Test Details</h6>
                  <p><strong>Test Name:</strong> {viewingItem.testName}</p>
                  <p><strong>Category:</strong> {viewingItem.testCategory}</p>
                  <p><strong>Collection Type:</strong> {viewingItem.collectionType}</p>
                  {viewingItem.homeAddress && <p><strong>Address:</strong> {viewingItem.homeAddress}</p>}
                  {viewingItem.specialInstructions && (
                    <p><strong>Special Instructions:</strong> {viewingItem.specialInstructions}</p>
                  )}
                </>
              ) : (
                <>
                  <h6>Appointment Details</h6>
                  <p><strong>Type:</strong> {viewingItem.appointmentType}</p>
                  <p><strong>Symptoms:</strong> {viewingItem.symptoms || 'Not specified'}</p>
                  <p><strong>Notes:</strong> {viewingItem.notes || 'No notes'}</p>
                  {viewingItem.diagnosis && <p><strong>Diagnosis:</strong> {viewingItem.diagnosis}</p>}
                  {viewingItem.prescription && <p><strong>Prescription:</strong> {viewingItem.prescription}</p>}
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

      {/* Edit Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit {editType === 'appointment' ? 'Appointment' : 'Test'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleUpdate}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Select 
                    value={editForm.status}
                    onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                    required
                  >
                    <option value="">Select status</option>
                    <option value="SCHEDULED">Scheduled</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Notes</Form.Label>
                  <Form.Control 
                    as="textarea"
                    rows={2}
                    value={editForm.notes}
                    onChange={(e) => setEditForm({...editForm, notes: e.target.value})}
                    placeholder="Add notes..."
                  />
                </Form.Group>
              </Col>
            </Row>
            
            {editType === 'appointment' && (
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Diagnosis</Form.Label>
                    <Form.Control 
                      as="textarea"
                      rows={3}
                      value={editForm.diagnosis}
                      onChange={(e) => setEditForm({...editForm, diagnosis: e.target.value})}
                      placeholder="Enter diagnosis..."
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Prescription</Form.Label>
                    <Form.Control 
                      as="textarea"
                      rows={3}
                      value={editForm.prescription}
                      onChange={(e) => setEditForm({...editForm, prescription: e.target.value})}
                      placeholder="Enter prescription..."
                    />
                  </Form.Group>
                </Col>
              </Row>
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
    </Container>
  );
};

export default NewDoctorDashboard;
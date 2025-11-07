import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Badge, Modal, Form, Nav } from 'react-bootstrap';
import { motion } from 'framer-motion';
import axios from 'axios';
import AuthService from '../services/authService';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showUserModal, setShowUserModal] = useState(false);
  const [showCenterModal, setShowCenterModal] = useState(false);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0,
    totalCenters: 0,
    totalTests: 0
  });
  const [users, setUsers] = useState([]);
  const [centers, setCenters] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [testBookings, setTestBookings] = useState([]);
  const [contactSubmissions, setContactSubmissions] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load all dashboard data
      const [usersResponse, centersResponse, appointmentsResponse] = await Promise.all([
        AuthService.apiCall('/api/admin/users'),
        AuthService.apiCall('/api/admin/diagnostic-centers'),
        AuthService.apiCall('/api/admin/appointments')
      ]);

      setUsers(usersResponse.data || []);
      setCenters(centersResponse.data || []);
      setAppointments(appointmentsResponse.data || []);

      // Load test bookings and contact submissions
      try {
        const bookingsResponse = await axios.get('http://localhost:8080/api/test-bookings', {
          headers: {
            'Authorization': `Bearer ${AuthService.getToken()}`
          }
        });
        setTestBookings(bookingsResponse.data);

        const contactResponse = await axios.get('http://localhost:8080/api/contact', {
          headers: {
            'Authorization': `Bearer ${AuthService.getToken()}`
          }
        });
        setContactSubmissions(contactResponse.data);
      } catch (apiError) {
        console.error('Error loading bookings/contact data:', apiError);
        setTestBookings([]);
        setContactSubmissions([]);
      }

      // Calculate stats
      const totalUsers = usersResponse.data?.length || 0;
      const totalDoctors = usersResponse.data?.filter(user => user.role === 'DOCTOR').length || 0;
      const totalPatients = usersResponse.data?.filter(user => user.role === 'PATIENT').length || 0;

      setStats({
        totalUsers,
        totalDoctors,
        totalPatients,
        totalAppointments: appointmentsResponse.data?.length || 0,
        totalCenters: centersResponse.data?.length || 0,
        totalTests: 25 // Placeholder
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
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
      <Row className="mb-4">
        <Col md={4} className="mb-3">
          <StatCard title="Total Users" value={stats.totalUsers} icon="fa-users" color="primary" index={0} />
        </Col>
        <Col md={4} className="mb-3">
          <StatCard title="Doctors" value={stats.totalDoctors} icon="fa-user-md" color="success" index={1} />
        </Col>
        <Col md={4} className="mb-3">
          <StatCard title="Patients" value={stats.totalPatients} icon="fa-user" color="info" index={2} />
        </Col>
        <Col md={4} className="mb-3">
          <StatCard title="Appointments" value={stats.totalAppointments} icon="fa-calendar" color="warning" index={3} />
        </Col>
        <Col md={4} className="mb-3">
          <StatCard title="Centers" value={stats.totalCenters} icon="fa-hospital" color="danger" index={4} />
        </Col>
        <Col md={4} className="mb-3">
          <StatCard title="Tests Available" value={stats.totalTests} icon="fa-vial" color="secondary" index={5} />
        </Col>
      </Row>

      <Row>
        <Col lg={8}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Recent Appointments</h5>
            </Card.Header>
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.slice(0, 5).map((appointment, index) => (
                    <tr key={index}>
                      <td>{appointment.patientName || 'Patient'}</td>
                      <td>{appointment.doctorName || 'Doctor'}</td>
                      <td>{new Date(appointment.appointmentDate).toLocaleDateString()}</td>
                      <td>
                        <Badge bg={appointment.status === 'CONFIRMED' ? 'success' : 'warning'}>
                          {appointment.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white">
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button variant="primary" onClick={() => setShowUserModal(true)}>
                  <i className="fas fa-user-plus me-2"></i>
                  Add New User
                </Button>
                <Button variant="success" onClick={() => setShowCenterModal(true)}>
                  <i className="fas fa-hospital me-2"></i>
                  Add Diagnostic Center
                </Button>
                <Button variant="info">
                  <i className="fas fa-chart-bar me-2"></i>
                  View Reports
                </Button>
                <Button variant="warning">
                  <i className="fas fa-cog me-2"></i>
                  System Settings
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );

  const UsersTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">User Management</h5>
        <Button variant="primary" onClick={() => setShowUserModal(true)}>
          <i className="fas fa-plus me-2"></i>
          Add User
        </Button>
      </Card.Header>
      <Card.Body>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{user.firstName} {user.lastName}</td>
                <td>{user.email}</td>
                <td>
                  <Badge bg={user.role === 'ADMIN' ? 'danger' : user.role === 'DOCTOR' ? 'success' : 'info'}>
                    {user.role}
                  </Badge>
                </td>
                <td>
                  <Badge bg="success">Active</Badge>
                </td>
                <td>
                  <Button variant="outline-primary" size="sm" className="me-1">
                    <i className="fas fa-edit"></i>
                  </Button>
                  <Button variant="outline-danger" size="sm">
                    <i className="fas fa-trash"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );

  const CentersTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Diagnostic Centers</h5>
        <Button variant="primary" onClick={() => setShowCenterModal(true)}>
          <i className="fas fa-plus me-2"></i>
          Add Center
        </Button>
      </Card.Header>
      <Card.Body>
        <Table responsive hover>
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {centers.map((center, index) => (
              <tr key={index}>
                <td>{center.name}</td>
                <td>{center.address}</td>
                <td>{center.contactNumber}</td>
                <td>
                  <Badge bg="success">Active</Badge>
                </td>
                <td>
                  <Button variant="outline-primary" size="sm" className="me-1">
                    <i className="fas fa-edit"></i>
                  </Button>
                  <Button variant="outline-danger" size="sm">
                    <i className="fas fa-trash"></i>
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
            <Badge bg="warning" className="me-2">{testBookings.filter(b => b.status === 'PENDING').length} Pending</Badge>
            <Badge bg="success">{testBookings.filter(b => b.status === 'CONFIRMED').length} Confirmed</Badge>
          </div>
        </div>
      </Card.Header>
      <Card.Body>
        {testBookings.length === 0 ? (
          <div className="text-center py-4">
            <i className="fas fa-flask fa-3x text-muted mb-3"></i>
            <h5 className="text-muted">No test bookings found</h5>
            <p className="text-muted">Test bookings will appear here when patients make bookings</p>
          </div>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Patient Details</th>
                <th>Test Info</th>
                <th>Appointment</th>
                <th>Payment</th>
                <th>Status</th>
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
                    {booking.appointmentDate ? (
                      <div>
                        <div>{new Date(booking.appointmentDate).toLocaleDateString()}</div>
                        <small className="text-muted">{booking.timeSlot}</small>
                      </div>
                    ) : (
                      <span className="text-muted">Not scheduled</span>
                    )}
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
                    <div className="btn-group" role="group">
                      <Button variant="outline-primary" size="sm" title="View Details">
                        <i className="fas fa-eye"></i>
                      </Button>
                      <Button variant="outline-success" size="sm" title="Edit">
                        <i className="fas fa-edit"></i>
                      </Button>
                      <Button variant="outline-danger" size="sm" title="Delete">
                        <i className="fas fa-trash"></i>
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

  const ContactManagementTab = () => (
    <Card className="border-0 shadow-sm">
      <Card.Header className="bg-white">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Contact Submission Management</h5>
          <div>
            <Badge bg="primary" className="me-2">{contactSubmissions.length} Total</Badge>
            <Badge bg="danger" className="me-2">{contactSubmissions.filter(c => c.status === 'NEW').length} New</Badge>
            <Badge bg="warning" className="me-2">{contactSubmissions.filter(c => c.status === 'IN_PROGRESS').length} In Progress</Badge>
            <Badge bg="success">{contactSubmissions.filter(c => c.status === 'RESPONDED').length} Responded</Badge>
          </div>
        </div>
      </Card.Header>
      <Card.Body>
        {contactSubmissions.length === 0 ? (
          <div className="text-center py-4">
            <i className="fas fa-envelope fa-3x text-muted mb-3"></i>
            <h5 className="text-muted">No contact submissions found</h5>
            <p className="text-muted">Contact submissions will appear here when users submit inquiries</p>
          </div>
        ) : (
          <Table responsive hover>
            <thead>
              <tr>
                <th>Date</th>
                <th>Contact Details</th>
                <th>Subject</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contactSubmissions.map((submission) => (
                <tr key={submission.id}>
                  <td>{new Date(submission.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div>
                      <div className="fw-bold">{submission.fullName}</div>
                      <small className="text-muted">{submission.email}</small><br/>
                      {submission.phone && <small className="text-muted">{submission.phone}</small>}
                    </div>
                  </td>
                  <td>
                    <div>
                      <div className="fw-bold">{submission.subject}</div>
                      <small className="text-muted text-truncate" style={{maxWidth: '200px'}}>
                        {submission.message}
                      </small>
                    </div>
                  </td>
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
                    {submission.assignedTo || (
                      <span className="text-muted">Unassigned</span>
                    )}
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      <Button variant="outline-primary" size="sm" title="View/Reply">
                        <i className="fas fa-reply"></i>
                      </Button>
                      <Button variant="outline-info" size="sm" title="Assign">
                        <i className="fas fa-user"></i>
                      </Button>
                      <Button variant="outline-success" size="sm" title="Mark Resolved">
                        <i className="fas fa-check"></i>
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
              <h2 className="fw-bold mb-0">Admin Dashboard</h2>
              <p className="text-muted">Manage your healthcare system</p>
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
                <Nav.Link eventKey="users">
                  <i className="fas fa-users me-2"></i>
                  Users
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="test-bookings">
                  <i className="fas fa-flask me-2"></i>
                  Test Bookings
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="contact-management">
                  <i className="fas fa-envelope me-2"></i>
                  Contact Management
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="centers">
                  <i className="fas fa-hospital me-2"></i>
                  Centers
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="appointments">
                  <i className="fas fa-calendar me-2"></i>
                  Appointments
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </Col>
        </Row>

        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'users' && <UsersTab />}
        {activeTab === 'test-bookings' && <TestBookingsTab />}
        {activeTab === 'contact-management' && <ContactManagementTab />}
        {activeTab === 'centers' && <CentersTab />}
        {activeTab === 'appointments' && (
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white">
              <h5 className="mb-0">All Appointments</h5>
            </Card.Header>
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appointment, index) => (
                    <tr key={index}>
                      <td>{appointment.patientName || 'Patient'}</td>
                      <td>{appointment.doctorName || 'Doctor'}</td>
                      <td>{new Date(appointment.appointmentDate).toLocaleDateString()}</td>
                      <td>{appointment.timeSlot || 'N/A'}</td>
                      <td>
                        <Badge bg={appointment.status === 'CONFIRMED' ? 'success' : 'warning'}>
                          {appointment.status}
                        </Badge>
                      </td>
                      <td>
                        <Button variant="outline-primary" size="sm" className="me-1">
                          <i className="fas fa-edit"></i>
                        </Button>
                        <Button variant="outline-danger" size="sm">
                          <i className="fas fa-trash"></i>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        )}

        {/* Add User Modal */}
        <Modal show={showUserModal} onHide={() => setShowUserModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Add New User</Modal.Title>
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
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="Enter email" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Role</Form.Label>
                <Form.Select>
                  <option value="">Select role</option>
                  <option value="ADMIN">Admin</option>
                  <option value="DOCTOR">Doctor</option>
                  <option value="PATIENT">Patient</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control type="tel" placeholder="Enter phone number" />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowUserModal(false)}>
              Cancel
            </Button>
            <Button variant="primary">
              Add User
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Add Center Modal */}
        <Modal show={showCenterModal} onHide={() => setShowCenterModal(false)} size="lg">
          <Modal.Header closeButton>
            <Modal.Title>Add Diagnostic Center</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Center Name</Form.Label>
                <Form.Control type="text" placeholder="Enter center name" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder="Enter address" />
              </Form.Group>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Contact Number</Form.Label>
                    <Form.Control type="tel" placeholder="Enter contact number" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Enter email" />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Operating Hours</Form.Label>
                <Form.Control type="text" placeholder="e.g., 9:00 AM - 6:00 PM" />
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCenterModal(false)}>
              Cancel
            </Button>
            <Button variant="primary">
              Add Center
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </div>
  );
};

export default AdminDashboard;
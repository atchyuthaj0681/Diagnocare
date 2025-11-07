import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import AuthService, { API } from '../services/authService';

const BookTest = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    patientAge: '',
    patientGender: '',
    testName: '',
    testCategory: '',
    testPrice: 0,
    appointmentDate: '',
    appointmentTime: '',
    labName: '',
    labAddress: '',
    collectionType: 'LAB_VISIT',
    homeAddress: '',
    specialInstructions: '',
    fastingRequired: false,
    reportDeliveryMethod: 'Email',
    totalAmount: 0
  });

  const calculateAge = (dateOfBirth) => {
    if (!dateOfBirth) return '';
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  // Check authentication on component mount
  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (!user) {
      navigate('/login', { state: { message: 'Please login to book a test' } });
      return;
    }
    setCurrentUser(user);
    
    // Pre-fill user information
    setFormData(prevData => ({
      ...prevData,
      patientName: `${user.firstName} ${user.lastName}`,
      patientEmail: user.email,
      patientPhone: user.phoneNumber || '',
      patientAge: user.dateOfBirth ? calculateAge(user.dateOfBirth) : '',
      patientGender: user.gender || ''
    }));
  }, [navigate]);

  const testOptions = [
    { value: 'cbc', label: 'Complete Blood Count (CBC)', price: 250, category: 'Pathology', fasting: false },
    { value: 'lipid', label: 'Lipid Profile', price: 400, category: 'Pathology', fasting: true },
    { value: 'lft', label: 'Liver Function Test', price: 800, category: 'Pathology', fasting: true },
    { value: 'thyroid', label: 'Thyroid Profile', price: 500, category: 'Pathology', fasting: false },
    { value: 'xray-chest', label: 'Chest X-Ray', price: 300, category: 'Radiology', fasting: false },
    { value: 'ultrasound', label: 'Ultrasound Abdomen', price: 800, category: 'Radiology', fasting: true },
    { value: 'ecg', label: 'ECG', price: 200, category: 'Cardiology', fasting: false },
    { value: 'echo', label: '2D Echo', price: 1200, category: 'Cardiology', fasting: false },
    { value: 'basic-package', label: 'Basic Health Package', price: 1500, category: 'Package', fasting: true },
    { value: 'executive-package', label: 'Executive Health Package', price: 3500, category: 'Package', fasting: true }
  ];

  const labOptions = [
    { value: 'central', label: 'DiagnoCare Central Lab', address: '123 Medical Street, City Center' },
    { value: 'healthfirst', label: 'HealthFirst Diagnostics', address: '456 Health Avenue, Downtown' },
    { value: 'medicare', label: 'MediCare Lab Services', address: '789 Wellness Road, Suburbs' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'testName') {
      const selectedTest = testOptions.find(test => test.value === value);
      if (selectedTest) {
        setFormData(prev => ({
          ...prev,
          testName: selectedTest.label,
          testCategory: selectedTest.category,
          testPrice: selectedTest.price,
          fastingRequired: selectedTest.fasting,
          totalAmount: selectedTest.price + (prev.collectionType === 'HOME_COLLECTION' ? 200 : 0)
        }));
      }
    } else if (name === 'labName') {
      const selectedLab = labOptions.find(lab => lab.value === value);
      if (selectedLab) {
        setFormData(prev => ({
          ...prev,
          labName: selectedLab.label,
          labAddress: selectedLab.address
        }));
      }
    } else if (name === 'collectionType') {
      const homeCollectionFee = value === 'HOME_COLLECTION' ? 200 : 0;
      setFormData(prev => ({
        ...prev,
        [name]: value,
        totalAmount: prev.testPrice + homeCollectionFee
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Double-check authentication
      if (!currentUser) {
        navigate('/login', { state: { message: 'Please login to book a test' } });
        return;
      }

      // Validate required fields
      const requiredFields = ['patientName', 'patientEmail', 'patientPhone', 'patientAge', 'testName', 'appointmentDate', 'appointmentTime', 'labName'];
      const missingFields = requiredFields.filter(field => !formData[field]);
      
      if (missingFields.length > 0) {
        throw new Error(`Please fill in all required fields: ${missingFields.join(', ')}`);
      }

      if (formData.collectionType === 'HOME_COLLECTION' && !formData.homeAddress) {
        throw new Error('Home address is required for home collection');
      }

      // Prepare the test booking data with proper patient information
      const testBookingData = {
        testName: formData.testName,
        testCategory: formData.testCategory,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        collectionType: formData.collectionType,
        homeAddress: formData.homeAddress,
        specialInstructions: formData.specialInstructions,
        patientEmail: currentUser.email,
        patientName: `${currentUser.firstName} ${currentUser.lastName}`,
        patientPhone: formData.patientPhone || currentUser.phoneNumber || '',
        patientAge: formData.patientAge || (currentUser.dateOfBirth ? calculateAge(currentUser.dateOfBirth) : null),
        patientGender: currentUser.gender || 'MALE',
        status: 'PENDING'
      };

      const response = await API.post('/api/test-bookings', testBookingData);
      
      setSuccess(`Test booking created successfully! Your booking ID is: ${response.data.id}`);
      
      // Reset form after 3 seconds and redirect to patient dashboard
      setTimeout(() => {
        navigate('/patient/dashboard', { state: { message: 'Test booking created successfully!' } });
      }, 3000);

    } catch (error) {
      console.error('Booking error:', error);
      const errorMessage = error.response?.data?.message || error.response?.data || error.message || 'Failed to create booking. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <Container>
          <h1>Book a Test</h1>
          <p>Schedule your diagnostic tests with ease</p>
        </Container>
      </div>
      
      <Container className="my-5">
        <Row>
          <Col lg={8} className="mx-auto">
            <Card className="shadow">
              <Card.Body>
                <h3 className="text-center mb-4">Book Your Test</h3>
                
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}
                
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control 
                          type="text" 
                          name="patientName"
                          value={formData.patientName}
                          onChange={handleInputChange}
                          placeholder="Enter your full name" 
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Phone Number *</Form.Label>
                        <Form.Control 
                          type="tel" 
                          name="patientPhone"
                          value={formData.patientPhone}
                          onChange={handleInputChange}
                          placeholder="Enter your phone number" 
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email *</Form.Label>
                        <Form.Control 
                          type="email" 
                          name="patientEmail"
                          value={formData.patientEmail}
                          onChange={handleInputChange}
                          placeholder="Enter your email" 
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Age *</Form.Label>
                        <Form.Control 
                          type="number" 
                          name="patientAge"
                          value={formData.patientAge}
                          onChange={handleInputChange}
                          placeholder="Enter your age" 
                          min="1"
                          max="120"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Gender</Form.Label>
                        <Form.Select 
                          name="patientGender"
                          value={formData.patientGender}
                          onChange={handleInputChange}
                        >
                          <option value="">Select gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Select Test/Package *</Form.Label>
                        <Form.Select 
                          name="testName"
                          value={testOptions.find(test => test.label === formData.testName)?.value || ''}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Choose a test or package</option>
                          {testOptions.map((test) => (
                            <option key={test.value} value={test.value}>
                              {test.label} - ₹{test.price}
                            </option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  
                  {formData.fastingRequired && (
                    <Alert variant="warning" className="mb-3">
                      <i className="fas fa-exclamation-triangle me-2"></i>
                      This test requires fasting for 8-12 hours before sample collection.
                    </Alert>
                  )}
                  
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Preferred Date *</Form.Label>
                        <Form.Control 
                          type="date" 
                          name="appointmentDate"
                          value={formData.appointmentDate}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Preferred Time *</Form.Label>
                        <Form.Select 
                          name="appointmentTime"
                          value={formData.appointmentTime}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="">Select time slot</option>
                          <option value="Morning (6:00 AM - 12:00 PM)">Morning (6:00 AM - 12:00 PM)</option>
                          <option value="Afternoon (12:00 PM - 6:00 PM)">Afternoon (12:00 PM - 6:00 PM)</option>
                          <option value="Evening (6:00 PM - 10:00 PM)">Evening (6:00 PM - 10:00 PM)</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Preferred Lab Location *</Form.Label>
                    <Form.Select 
                      name="labName"
                      value={labOptions.find(lab => lab.label === formData.labName)?.value || ''}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select a lab</option>
                      {labOptions.map((lab) => (
                        <option key={lab.value} value={lab.value}>
                          {lab.label} - {lab.address}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Collection Type *</Form.Label>
                    <div>
                      <Form.Check
                        type="radio"
                        label="Visit Lab"
                        name="collectionType"
                        value="LAB_VISIT"
                        checked={formData.collectionType === 'LAB_VISIT'}
                        onChange={handleInputChange}
                        id="lab"
                        className="mb-2"
                      />
                      <Form.Check
                        type="radio"
                        label="Home Collection (+₹200)"
                        name="collectionType"
                        value="HOME_COLLECTION"
                        checked={formData.collectionType === 'HOME_COLLECTION'}
                        onChange={handleInputChange}
                        id="home"
                      />
                    </div>
                  </Form.Group>
                  
                  {formData.collectionType === 'HOME_COLLECTION' && (
                    <Form.Group className="mb-3">
                      <Form.Label>Home Address *</Form.Label>
                      <Form.Control 
                        as="textarea" 
                        rows={2}
                        name="homeAddress"
                        value={formData.homeAddress}
                        onChange={handleInputChange}
                        placeholder="Enter your complete address for sample collection"
                        required
                      />
                    </Form.Group>
                  )}
                  
                  <Form.Group className="mb-4">
                    <Form.Label>Special Instructions (Optional)</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      rows={3} 
                      name="specialInstructions"
                      value={formData.specialInstructions}
                      onChange={handleInputChange}
                      placeholder="Any special requirements or medical conditions" 
                    />
                  </Form.Group>
                  
                  {formData.testPrice > 0 && (
                    <div className="mb-4 p-3 bg-light rounded">
                      <h6>Booking Summary:</h6>
                      <div className="d-flex justify-content-between">
                        <span>Test: {formData.testName}</span>
                        <span>₹{formData.testPrice}</span>
                      </div>
                      {formData.collectionType === 'HOME_COLLECTION' && (
                        <div className="d-flex justify-content-between">
                          <span>Home Collection Fee:</span>
                          <span>₹200</span>
                        </div>
                      )}
                      <hr />
                      <div className="d-flex justify-content-between fw-bold">
                        <span>Total Amount:</span>
                        <span>₹{formData.totalAmount}</span>
                      </div>
                    </div>
                  )}
                  
                  <div className="text-center">
                    <Button 
                      variant="primary" 
                      size="lg" 
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Spinner size="sm" className="me-2" />
                          Booking...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-calendar-check me-2"></i>
                          Book Appointment
                        </>
                      )}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        
        <Row className="mt-5">
          <Col lg={10} className="mx-auto">
            <h3 className="text-center mb-4">Why Choose DiagnoCare?</h3>
            <Row>
              <Col md={3} className="text-center mb-3">
                <div className="icon-primary mb-3">
                  <i className="fas fa-clock"></i>
                </div>
                <h5>Quick Results</h5>
                <p className="text-muted">Same day or next day reports</p>
              </Col>
              <Col md={3} className="text-center mb-3">
                <div className="icon-primary mb-3">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h5>Accurate Reports</h5>
                <p className="text-muted">NABL certified lab standards</p>
              </Col>
              <Col md={3} className="text-center mb-3">
                <div className="icon-primary mb-3">
                  <i className="fas fa-home"></i>
                </div>
                <h5>Home Collection</h5>
                <p className="text-muted">Sample collection at your doorstep</p>
              </Col>
              <Col md={3} className="text-center mb-3">
                <div className="icon-primary mb-3">
                  <i className="fas fa-dollar-sign"></i>
                </div>
                <h5>Affordable Pricing</h5>
                <p className="text-muted">Competitive rates with quality</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default BookTest;
import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    priority: 'MEDIUM'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // Validate required fields
      const requiredFields = ['fullName', 'email', 'subject', 'message'];
      const missingFields = requiredFields.filter(field => !formData[field]);
      
      if (missingFields.length > 0) {
        throw new Error(`Please fill in all required fields: ${missingFields.join(', ')}`);
      }

      const response = await axios.post('http://localhost:8080/api/contact', formData);
      
      setSuccess('Thank you for contacting us! We will get back to you within 24 hours.');
      
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        priority: 'MEDIUM'
      });

    } catch (error) {
      console.error('Contact submission error:', error);
      setError(error.response?.data?.message || error.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <Container>
          <h1>Contact Us</h1>
          <p>Get in touch with us for any queries or support</p>
        </Container>
      </div>
      
      <Container className="my-5">
        <Row>
          <Col lg={8} className="mx-auto">
            <Row>
              <Col md={4} className="mb-4">
                <Card className="h-100 text-center shadow">
                  <Card.Body>
                    <div className="icon-primary mb-3">
                      <i className="fas fa-phone"></i>
                    </div>
                    <Card.Title>Phone</Card.Title>
                    <Card.Text>
                      +91 934-567-8900<br/>
                      +91 934-567-8901
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className="mb-4">
                <Card className="h-100 text-center shadow">
                  <Card.Body>
                    <div className="icon-primary mb-3">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <Card.Title>Email</Card.Title>
                    <Card.Text>
                      info@diagnocare.com<br/>
                      support@diagnocare.com
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={4} className="mb-4">
                <Card className="h-100 text-center shadow">
                  <Card.Body>
                    <div className="icon-primary mb-3">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <Card.Title>Address</Card.Title>
                    <Card.Text>
                      123 Medical Street<br/>
                      City Center, State 12345
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
        
        <Row className="mt-5">
          <Col lg={8} className="mx-auto">
            <Card className="shadow">
              <Card.Body>
                <h3 className="text-center mb-4">Send us a Message</h3>
                
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}
                
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control 
                          type="text" 
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="Enter your full name" 
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control 
                          type="tel" 
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Enter your phone number" 
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={8}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email *</Form.Label>
                        <Form.Control 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email" 
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group className="mb-3">
                        <Form.Label>Priority</Form.Label>
                        <Form.Select 
                          name="priority"
                          value={formData.priority}
                          onChange={handleInputChange}
                        >
                          <option value="LOW">Low</option>
                          <option value="MEDIUM">Medium</option>
                          <option value="HIGH">High</option>
                          <option value="URGENT">Urgent</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Subject *</Form.Label>
                    <Form.Control 
                      type="text" 
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Enter subject" 
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label>Message *</Form.Label>
                    <Form.Control 
                      as="textarea" 
                      rows={5} 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Enter your message" 
                      required
                    />
                  </Form.Group>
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
                          Sending...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-paper-plane me-2"></i>
                          Send Message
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
            <h3 className="text-center mb-4">Office Hours</h3>
            <Row>
              <Col md={3} className="text-center mb-3">
                <h5>Emergency Services</h5>
                <p className="text-muted">24/7 Available</p>
              </Col>
              <Col md={3} className="text-center mb-3">
                <h5>Lab Collection</h5>
                <p className="text-muted">Mon-Sun: 6:00 AM - 10:00 PM</p>
              </Col>
              <Col md={3} className="text-center mb-3">
                <h5>Customer Support</h5>
                <p className="text-muted">Mon-Fri: 8:00 AM - 8:00 PM</p>
              </Col>
              <Col md={3} className="text-center mb-3">
                <h5>Report Delivery</h5>
                <p className="text-muted">Same day or next day</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
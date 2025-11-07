import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

const Contact = () => {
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
                      Healthcare City, Bengaluru 512345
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
                <Form>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control type="text" placeholder="Enter your first name" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control type="text" placeholder="Enter your last name" />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" placeholder="Enter your email" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control type="tel" placeholder="Enter your phone number" />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control type="text" placeholder="Enter subject" />
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Label>Message</Form.Label>
                    <Form.Control as="textarea" rows={5} placeholder="Enter your message" />
                  </Form.Group>
                  <div className="text-center">
                    <Button variant="primary" size="lg" type="submit">
                      <i className="fas fa-paper-plane me-2"></i>
                      Send Message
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
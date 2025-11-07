import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const About = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <Container>
          <h1>About DiagnoCare</h1>
          <p>Leading the way in diagnostic healthcare with precision, care, and innovation</p>
        </Container>
      </div>
      
      <Container className="my-5">
        <Row className="mb-5">
          <Col lg={6}>
            <h2 className="text-primary mb-4">Our Mission</h2>
            <p className="lead">
              At DiagnoCare, we are committed to providing accurate, reliable, and accessible diagnostic services 
              that empower individuals to take control of their health journey.
            </p>
            <p>
              With state-of-the-art technology, experienced professionals, and a patient-centric approach, 
              we ensure that every test result contributes to better health outcomes for our community.
            </p>
          </Col>
          <Col lg={6}>
            <h2 className="text-primary mb-4">Our Vision</h2>
            <p className="lead">
              To be the most trusted name in diagnostic healthcare, setting new standards for quality, 
              accuracy, and patient care in the medical diagnostics industry.
            </p>
            <p>
              We envision a world where advanced diagnostic services are accessible to everyone, 
              enabling early detection and prevention of diseases for healthier communities.
            </p>
          </Col>
        </Row>
        
        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center shadow">
              <Card.Body>
                <div className="icon-primary mb-3">
                  <i className="fas fa-award"></i>
                </div>
                <Card.Title>NABL Certified</Card.Title>
                <Card.Text>
                  Our laboratories are certified by the National Accreditation Board for Testing 
                  and Calibration Laboratories (NABL).
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center shadow">
              <Card.Body>
                <div className="icon-primary mb-3">
                  <i className="fas fa-users"></i>
                </div>
                <Card.Title>Expert Team</Card.Title>
                <Card.Text>
                  Our team consists of highly qualified pathologists, technicians, and healthcare 
                  professionals with years of experience.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 text-center shadow">
              <Card.Body>
                <div className="icon-primary mb-3">
                  <i className="fas fa-microscope"></i>
                </div>
                <Card.Title>Advanced Technology</Card.Title>
                <Card.Text>
                  We use cutting-edge diagnostic equipment and follow international quality standards 
                  for accurate and reliable results.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
        
        <Row>
          <Col lg={8} className="mx-auto">
            <h2 className="text-center text-primary mb-4">Our Values</h2>
            <Row>
              <Col md={6}>
                <h5><i className="fas fa-heart text-primary me-2"></i>Compassionate Care</h5>
                <p>We treat every patient with empathy, respect, and understanding.</p>
              </Col>
              <Col md={6}>
                <h5><i className="fas fa-shield-alt text-primary me-2"></i>Quality Assurance</h5>
                <p>We maintain the highest standards of quality in all our services.</p>
              </Col>
              <Col md={6}>
                <h5><i className="fas fa-clock text-primary me-2"></i>Timely Service</h5>
                <p>We ensure quick turnaround times without compromising accuracy.</p>
              </Col>
              <Col md={6}>
                <h5><i className="fas fa-handshake text-primary me-2"></i>Trust & Integrity</h5>
                <p>We build lasting relationships based on trust and transparency.</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
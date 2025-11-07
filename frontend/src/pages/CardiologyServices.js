import React from 'react';
import { Container, Row, Col, Card, Button, Badge, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const CardiologyServices = () => {
  const cardiologyTests = [
    {
      category: "Basic Cardiac Tests",
      icon: "fas fa-heartbeat",
      tests: [
        { name: "ECG (Electrocardiogram)", price: "₹200", description: "Heart rhythm analysis", preparation: "None", time: "15 minutes" },
        { name: "Chest X-Ray", price: "₹300", description: "Heart size and shape", preparation: "None", time: "Immediate" },
        { name: "Blood Pressure Monitoring", price: "₹100", description: "BP measurement", preparation: "Rest for 10 min", time: "10 minutes" }
      ]
    },
    {
      category: "Advanced Cardiac Imaging",
      icon: "fas fa-heart",
      tests: [
        { name: "2D Echo Cardiography", price: "₹1200", description: "Heart structure and function", preparation: "None", time: "30 minutes" },
        { name: "Stress Echo", price: "₹2000", description: "Heart function under stress", preparation: "Comfortable clothes", time: "45 minutes" },
        { name: "Color Doppler Heart", price: "₹1800", description: "Blood flow analysis", preparation: "None", time: "30 minutes" },
        { name: "TEE (Trans Esophageal Echo)", price: "₹3500", description: "Detailed heart imaging", preparation: "Fasting 6 hours", time: "1 hour" }
      ]
    },
    {
      category: "Stress Testing",
      icon: "fas fa-running",
      tests: [
        { name: "TMT (Treadmill Test)", price: "₹1500", description: "Exercise stress test", preparation: "Comfortable attire", time: "45 minutes" },
        { name: "Pharmacological Stress Test", price: "₹2500", description: "Drug-induced stress test", preparation: "Fasting 4 hours", time: "1 hour" },
        { name: "6-Minute Walk Test", price: "₹500", description: "Exercise capacity test", preparation: "Comfortable shoes", time: "20 minutes" }
      ]
    },
    {
      category: "Cardiac Monitoring",
      icon: "fas fa-chart-line",
      tests: [
        { name: "24-Hour Holter Monitoring", price: "₹2500", description: "24-hour heart rhythm monitoring", preparation: "Normal activities", time: "24 hours" },
        { name: "48-Hour Holter Monitoring", price: "₹3500", description: "48-hour heart rhythm monitoring", preparation: "Normal activities", time: "48 hours" },
        { name: "Event Monitor", price: "₹2000", description: "Symptom-triggered recording", preparation: "Normal activities", time: "1-2 weeks" }
      ]
    }
  ];

  const cardiacBloodTests = [
    { name: "Troponin I", price: "₹600", description: "Heart attack marker", urgency: "Emergency" },
    { name: "CK-MB", price: "₹400", description: "Heart muscle enzyme", urgency: "Urgent" },
    { name: "BNP/NT-proBNP", price: "₹1200", description: "Heart failure marker", urgency: "Routine" },
    { name: "D-Dimer", price: "₹800", description: "Blood clot marker", urgency: "Urgent" },
    { name: "Lipid Profile", price: "₹400", description: "Cholesterol levels", urgency: "Routine" },
    { name: "hs-CRP", price: "₹500", description: "Inflammation marker", urgency: "Routine" }
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
        <Container>
          <h1>
            <i className="fas fa-heartbeat me-3"></i>
            Cardiology Services
          </h1>
          <p>Comprehensive cardiac health evaluations and monitoring</p>
        </Container>
      </div>

      {/* Services Content */}
      <Container className="py-5">
        {/* Overview Section */}
        <Row className="mb-5">
          <Col lg={8}>
            <h2>Complete Cardiac Care</h2>
            <p className="lead">
              Our cardiology department offers comprehensive heart health services including diagnostic testing, 
              monitoring, and specialized cardiac procedures. We use advanced technology to provide accurate 
              diagnosis and personalized treatment plans.
            </p>
            <div className="row">
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li><i className="fas fa-check text-success me-2"></i>Board-Certified Cardiologists</li>
                  <li><i className="fas fa-check text-success me-2"></i>Advanced Cardiac Equipment</li>
                  <li><i className="fas fa-check text-success me-2"></i>Emergency Cardiac Care</li>
                </ul>
              </div>
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li><i className="fas fa-check text-success me-2"></i>Preventive Screenings</li>
                  <li><i className="fas fa-check text-success me-2"></i>Same Day Results</li>
                  <li><i className="fas fa-check text-success me-2"></i>Cardiac Rehabilitation</li>
                </ul>
              </div>
            </div>
          </Col>
          <Col lg={4}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="service-icon mx-auto mb-3" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                  <i className="fas fa-heartbeat"></i>
                </div>
                <h5>Cardiac Assessment</h5>
                <p className="text-muted">Schedule your heart health check</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Cardiac Tests */}
        {cardiologyTests.map((category, index) => (
          <div key={index} className="mb-5">
            <h3 className="mb-4">
              <i className={`${category.icon} me-2 text-primary`}></i>
              {category.category}
            </h3>
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-0">
                <Table responsive className="mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th>Test Name</th>
                      <th>Description</th>
                      <th>Price</th>
                      <th>Preparation</th>
                      <th>Duration</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.tests.map((test, testIndex) => (
                      <tr key={testIndex}>
                        <td className="fw-semibold">{test.name}</td>
                        <td className="text-muted">{test.description}</td>
                        <td>
                          <Badge bg="primary" className="fs-6">{test.price}</Badge>
                        </td>
                        <td>
                          <Badge bg={test.preparation === 'None' ? 'success' : 'warning'}>
                            {test.preparation}
                          </Badge>
                        </td>
                        <td>
                          <small className="text-muted">
                            <i className="fas fa-clock me-1"></i>
                            {test.time}
                          </small>
                        </td>
                        <td>
                          <Button 
                            as={Link}
                            to="/book-test"
                            variant="outline-primary" 
                            size="sm"
                          >
                            Book
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </div>
        ))}

        {/* Cardiac Blood Tests */}
        <Row className="mt-5">
          <Col lg={12}>
            <h3 className="mb-4">
              <i className="fas fa-tint me-2 text-primary"></i>
              Cardiac Blood Markers
            </h3>
          </Col>
          {cardiacBloodTests.map((test, index) => (
            <Col md={6} lg={4} key={index} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="p-3">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6 className="fw-bold mb-0">{test.name}</h6>
                    <Badge bg={
                      test.urgency === 'Emergency' ? 'danger' :
                      test.urgency === 'Urgent' ? 'warning' : 'success'
                    }>
                      {test.urgency}
                    </Badge>
                  </div>
                  <p className="text-muted small mb-3">{test.description}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="text-primary mb-0">{test.price}</h5>
                    <Button as={Link} to="/book-test" variant="outline-primary" size="sm">
                      Book
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Cardiac Packages */}
        <Row className="mt-5">
          <Col lg={12}>
            <h3 className="mb-4">Cardiac Health Packages</h3>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-heart fa-3x text-primary"></i>
                </div>
                <h5 className="text-primary">Basic Cardiac Package</h5>
                <h3 className="text-success">₹1800</h3>
                <p className="text-muted">ECG + Echo + Lipid Profile</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Package
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-heartbeat fa-3x text-primary"></i>
                </div>
                <h5 className="text-primary">Comprehensive Cardiac</h5>
                <h3 className="text-success">₹3800</h3>
                <p className="text-muted">Complete cardiac evaluation</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Package
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="mb-3">
                  <i className="fas fa-stethoscope fa-3x text-primary"></i>
                </div>
                <h5 className="text-primary">Executive Cardiac</h5>
                <h3 className="text-success">₹6500</h3>
                <p className="text-muted">Premium cardiac assessment</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Package
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Emergency Cardiac Care */}
        <Row className="mt-5">
          <Col lg={12}>
            <Card className="border-0 shadow-sm bg-danger text-white">
              <Card.Body className="py-4 text-center">
                <h4>
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  Emergency Cardiac Care
                </h4>
                <p className="mb-3">24/7 emergency cardiac services available</p>
                <div className="d-flex justify-content-center gap-3">
                  <Button variant="light" className="px-4">
                    <i className="fas fa-phone me-2"></i>
                    Emergency: 911
                  </Button>
                  <Button variant="outline-light" className="px-4">
                    <i className="fas fa-ambulance me-2"></i>
                    Ambulance
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* CTA Section */}
        <Row className="mt-5">
          <Col lg={12}>
            <Card className="border-0 shadow-sm" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
              <Card.Body className="py-4 text-white text-center">
                <h4>Heart Health Consultation</h4>
                <p className="mb-3">Schedule a consultation with our cardiologist</p>
                <div className="d-flex justify-content-center gap-3">
                  <Button as={Link} to="/contact" variant="light" className="px-4">
                    <i className="fas fa-user-md me-2"></i>
                    Book Consultation
                  </Button>
                  <Button as={Link} to="/book-test" variant="outline-light" className="px-4">
                    <i className="fas fa-calendar-plus me-2"></i>
                    Book Test
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CardiologyServices;
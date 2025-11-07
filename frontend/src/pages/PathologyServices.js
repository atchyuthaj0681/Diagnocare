import React from 'react';
import { Container, Row, Col, Card, Button, Badge, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const PathologyServices = () => {
  const pathologyTests = [
    {
      category: "Blood Tests",
      tests: [
        { name: "Complete Blood Count (CBC)", price: "₹250", description: "Complete analysis of blood cells", fasting: "No", time: "2-4 hours" },
        { name: "Blood Sugar (Fasting)", price: "₹120", description: "Fasting glucose levels", fasting: "Yes", time: "1-2 hours" },
        { name: "Blood Sugar (Random)", price: "₹120", description: "Random glucose levels", fasting: "No", time: "1-2 hours" },
        { name: "HbA1c (Glycated Hemoglobin)", price: "₹400", description: "3-month average blood sugar", fasting: "No", time: "4-6 hours" },
        { name: "Hemoglobin", price: "₹150", description: "Oxygen-carrying protein levels", fasting: "No", time: "2 hours" }
      ]
    },
    {
      category: "Organ Function Tests",
      tests: [
        { name: "Liver Function Test (LFT)", price: "₹800", description: "Complete liver health assessment", fasting: "Yes", time: "4-6 hours" },
        { name: "Kidney Function Test (KFT)", price: "₹600", description: "Kidney health evaluation", fasting: "No", time: "4-6 hours" },
        { name: "Thyroid Profile (T3, T4, TSH)", price: "₹500", description: "Thyroid hormone levels", fasting: "No", time: "24 hours" },
        { name: "Lipid Profile", price: "₹400", description: "Cholesterol and triglycerides", fasting: "Yes", time: "4-6 hours" }
      ]
    },
    {
      category: "Cardiac Markers",
      tests: [
        { name: "Troponin I", price: "₹600", description: "Heart muscle damage marker", fasting: "No", time: "2-4 hours" },
        { name: "CK-MB", price: "₹400", description: "Heart enzyme levels", fasting: "No", time: "2-4 hours" },
        { name: "LDH", price: "₹300", description: "Lactate dehydrogenase", fasting: "No", time: "4-6 hours" }
      ]
    },
    {
      category: "Infection Markers",
      tests: [
        { name: "ESR", price: "₹200", description: "Erythrocyte sedimentation rate", fasting: "No", time: "2 hours" },
        { name: "CRP", price: "₹400", description: "C-reactive protein", fasting: "No", time: "4-6 hours" },
        { name: "Procalcitonin", price: "₹800", description: "Bacterial infection marker", fasting: "No", time: "4-6 hours" }
      ]
    }
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <Container>
          <h1>
            <i className="fas fa-tint me-3"></i>
            Pathology Services
          </h1>
          <p>Comprehensive blood analysis and diagnostic testing</p>
        </Container>
      </div>

      {/* Services Content */}
      <Container className="py-5">
        {/* Overview Section */}
        <Row className="mb-5">
          <Col lg={8}>
            <h2>About Our Pathology Services</h2>
            <p className="lead">
              Our state-of-the-art pathology laboratory offers comprehensive blood analysis and diagnostic testing services. 
              We use advanced equipment and follow strict quality control measures to ensure accurate and reliable results.
            </p>
            <div className="row">
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li><i className="fas fa-check text-success me-2"></i>NABL Accredited Laboratory</li>
                  <li><i className="fas fa-check text-success me-2"></i>Advanced Equipment</li>
                  <li><i className="fas fa-check text-success me-2"></i>Quality Assured Results</li>
                </ul>
              </div>
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li><i className="fas fa-check text-success me-2"></i>Home Sample Collection</li>
                  <li><i className="fas fa-check text-success me-2"></i>Digital Reports</li>
                  <li><i className="fas fa-check text-success me-2"></i>Expert Consultation</li>
                </ul>
              </div>
            </div>
          </Col>
          <Col lg={4}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="service-icon mx-auto mb-3" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                  <i className="fas fa-tint"></i>
                </div>
                <h5>Quick Booking</h5>
                <p className="text-muted">Book your pathology tests online</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Test Categories */}
        {pathologyTests.map((category, index) => (
          <div key={index} className="mb-5">
            <h3 className="mb-4">
              <i className="fas fa-flask me-2 text-primary"></i>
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
                      <th>Fasting Required</th>
                      <th>Report Time</th>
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
                          {test.fasting === 'Yes' ? (
                            <Badge bg="warning">Yes</Badge>
                          ) : (
                            <Badge bg="success">No</Badge>
                          )}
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

        {/* Popular Packages */}
        <Row className="mt-5">
          <Col lg={12}>
            <h3 className="mb-4">Popular Pathology Packages</h3>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <h5 className="text-primary">Basic Package</h5>
                <h3 className="text-success">₹800</h3>
                <p className="text-muted">CBC, Blood Sugar, Lipid Profile</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Package
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <h5 className="text-primary">Comprehensive Package</h5>
                <h3 className="text-success">₹1500</h3>
                <p className="text-muted">LFT, KFT, Thyroid, CBC, Sugar</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Package
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <h5 className="text-primary">Executive Package</h5>
                <h3 className="text-success">₹2500</h3>
                <p className="text-muted">Complete Health Panel</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Package
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* CTA Section */}
        <Row className="mt-5">
          <Col lg={12}>
            <Card className="border-0 shadow-sm" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              <Card.Body className="py-4 text-white text-center">
                <h4>Need Help Choosing the Right Test?</h4>
                <p className="mb-3">Our healthcare experts are here to guide you</p>
                <div className="d-flex justify-content-center gap-3">
                  <Button as={Link} to="/contact" variant="light" className="px-4">
                    <i className="fas fa-phone me-2"></i>
                    Contact Us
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

export default PathologyServices;
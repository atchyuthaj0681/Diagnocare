import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Tests = () => {
  const testPackages = [
    {
      id: 1,
      name: "Complete Blood Count (CBC)",
      description: "Comprehensive blood analysis including hemoglobin, WBC, RBC counts",
      price: "$35",
      category: "Blood Tests",
      popular: true
    },
    {
      id: 2,
      name: "Lipid Profile",
      description: "Cholesterol and triglyceride levels assessment",
      price: "$40",
      category: "Blood Tests",
      popular: false
    },
    {
      id: 3,
      name: "Basic Health Checkup",
      description: "Essential tests including CBC, blood sugar, lipid profile",
      price: "$120",
      category: "Packages",
      popular: true
    },
    {
      id: 4,
      name: "Thyroid Function Test",
      description: "TSH, T3, T4 levels to assess thyroid health",
      price: "$50",
      category: "Hormonal Tests",
      popular: false
    },
    {
      id: 5,
      name: "Comprehensive Health Package",
      description: "Complete health screening with 50+ parameters",
      price: "$250",
      category: "Packages",
      popular: true
    },
    {
      id: 6,
      name: "Diabetes Panel",
      description: "HbA1c, fasting glucose, and post-meal glucose tests",
      price: "$60",
      category: "Diabetes",
      popular: false
    }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <Container>
          <h1>Tests & Packages</h1>
          <p>Choose from our comprehensive range of diagnostic tests and health packages</p>
        </Container>
      </div>
      
      <Container className="my-5">
        <Row>
          {testPackages.map(test => (
            <Col md={6} lg={4} key={test.id} className="mb-4">
              <Card className="h-100 shadow">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Badge bg="primary">{test.category}</Badge>
                    {test.popular && <Badge bg="warning">Popular</Badge>}
                  </div>
                  <Card.Title className="h5">{test.name}</Card.Title>
                  <Card.Text className="text-muted">
                    {test.description}
                  </Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <h4 className="text-primary mb-0">{test.price}</h4>
                    <Button as={Link} to="/book-test" variant="outline-primary" size="sm">
                      Book Now
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        
        <div className="text-center mt-5">
          <h3>Need Help Choosing?</h3>
          <p className="text-muted mb-4">Our healthcare experts can help you select the right tests based on your needs.</p>
          <Button as={Link} to="/contact" variant="primary" size="lg">
            <i className="fas fa-phone me-2"></i>
            Consult Our Experts
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default Tests;
import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const AllServices = () => {
  const allServices = [
    {
      category: "Pathology",
      icon: "fas fa-tint",
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      description: "Complete blood analysis and diagnostic testing",
      services: [
        { name: "Complete Blood Count (CBC)", price: "₹250", time: "2-4 hours" },
        { name: "Blood Sugar (Fasting/Random)", price: "₹120", time: "1-2 hours" },
        { name: "Liver Function Test", price: "₹800", time: "4-6 hours" },
        { name: "Kidney Function Test", price: "₹600", time: "4-6 hours" },
        { name: "Thyroid Profile", price: "₹500", time: "24 hours" },
        { name: "Lipid Profile", price: "₹400", time: "4-6 hours" }
      ]
    },
    {
      category: "Radiology",
      icon: "fas fa-x-ray",
      color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      description: "Advanced medical imaging and diagnostic services",
      services: [
        { name: "Digital X-Ray", price: "₹300", time: "30 minutes" },
        { name: "Ultrasound Abdomen", price: "₹800", time: "30 minutes" },
        { name: "CT Scan Head", price: "₹3500", time: "1 hour" },
        { name: "MRI Brain", price: "₹8000", time: "45 minutes" },
        { name: "Mammography", price: "₹1200", time: "30 minutes" },
        { name: "DEXA Scan", price: "₹1500", time: "30 minutes" }
      ]
    },
    {
      category: "Cardiology",
      icon: "fas fa-heartbeat",
      color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      description: "Comprehensive cardiac health evaluations",
      services: [
        { name: "ECG (Electrocardiogram)", price: "₹200", time: "15 minutes" },
        { name: "2D Echo Cardiography", price: "₹1200", time: "30 minutes" },
        { name: "Stress Test (TMT)", price: "₹1500", time: "45 minutes" },
        { name: "Holter Monitoring", price: "₹2500", time: "24 hours" },
        { name: "Color Doppler Heart", price: "₹1800", time: "30 minutes" },
        { name: "Cardiac Enzymes", price: "₹800", time: "4-6 hours" }
      ]
    },
    {
      category: "Health Packages",
      icon: "fas fa-shield-alt",
      color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      description: "Comprehensive health check-up packages",
      services: [
        { name: "Basic Health Package", price: "₹1500", time: "Half day" },
        { name: "Executive Health Package", price: "₹3500", time: "Full day" },
        { name: "Master Health Package", price: "₹5500", time: "Full day" },
        { name: "Women's Health Package", price: "₹2800", time: "Half day" },
        { name: "Senior Citizen Package", price: "₹4200", time: "Full day" },
        { name: "Cardiac Package", price: "₹3800", time: "Half day" }
      ]
    }
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header">
        <Container>
          <h1>All Services</h1>
          <p>Comprehensive healthcare services for all your medical needs</p>
        </Container>
      </div>

      {/* Services Content */}
      <Container className="py-5">
        {allServices.map((category, index) => (
          <div key={index} className="mb-5">
            <Row>
              <Col lg={12}>
                <Card className="border-0 shadow-sm mb-4">
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-center mb-4">
                      <div 
                        className="service-icon me-4"
                        style={{ background: category.color }}
                      >
                        <i className={category.icon}></i>
                      </div>
                      <div>
                        <h2 className="mb-2">{category.category}</h2>
                        <p className="text-muted mb-0">{category.description}</p>
                      </div>
                    </div>

                    <Row>
                      {category.services.map((service, serviceIndex) => (
                        <Col md={6} lg={4} key={serviceIndex} className="mb-3">
                          <Card className="h-100 border-0 bg-light">
                            <Card.Body className="p-3">
                              <h6 className="fw-bold mb-2">{service.name}</h6>
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <Badge bg="primary" className="fs-6">{service.price}</Badge>
                                <small className="text-muted">
                                  <i className="fas fa-clock me-1"></i>
                                  {service.time}
                                </small>
                              </div>
                              <Button 
                                as={Link}
                                to="/book-test"
                                variant="outline-primary" 
                                size="sm" 
                                className="w-100"
                              >
                                Book Now
                              </Button>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>

                    <div className="text-center mt-4">
                      <Button 
                        as={Link}
                        to={`/services/${category.category.toLowerCase()}`}
                        style={{ background: category.color }}
                        className="border-0 text-white px-4 py-2"
                      >
                        View {category.category} Details
                        <i className="fas fa-arrow-right ms-2"></i>
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </div>
        ))}

        {/* CTA Section */}
        <Row className="mt-5">
          <Col lg={12} className="text-center">
            <Card className="border-0 shadow-sm" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              <Card.Body className="py-5 text-white">
                <h3>Ready to Book Your Health Tests?</h3>
                <p className="mb-4">Get started with our easy online booking system</p>
                <div className="d-flex justify-content-center gap-3">
                  <Button 
                    as={Link}
                    to="/book-test"
                    variant="light" 
                    size="lg"
                    className="px-4 py-2"
                  >
                    <i className="fas fa-calendar-plus me-2"></i>
                    Book a Test
                  </Button>
                  <Button 
                    as={Link}
                    to="/find-lab"
                    variant="outline-light" 
                    size="lg"
                    className="px-4 py-2"
                  >
                    <i className="fas fa-map-marker-alt me-2"></i>
                    Find Lab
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

export default AllServices;
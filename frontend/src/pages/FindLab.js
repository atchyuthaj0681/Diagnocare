import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, Badge, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const FindLab = () => {
  const [selectedLab, setSelectedLab] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const labs = [
    {
      id: 1,
      name: "DiagnoCare Central Lab",
      address: "123 Medical Street, City Center",
      phone: "+1 234-567-8900",
      hours: "24/7 Available",
      services: ["Pathology", "Radiology", "Cardiology", "Emergency"],
      rating: 4.8,
      distance: "1.2 km",
      image: "fas fa-hospital",
      features: ["Home Collection", "Online Reports", "Parking Available", "Wheelchair Accessible"]
    },
    {
      id: 2,
      name: "HealthFirst Diagnostics",
      address: "456 Health Avenue, Downtown",
      phone: "+1 234-567-8901",
      hours: "Mon-Sat 8AM-8PM",
      services: ["Pathology", "Ultrasound", "X-Ray"],
      rating: 4.6,
      distance: "2.1 km",
      image: "fas fa-clinic-medical",
      features: ["Home Collection", "Digital Reports", "Express Service"]
    },
    {
      id: 3,
      name: "MediCare Lab Services",
      address: "789 Wellness Road, Suburbs",
      phone: "+1 234-567-8902",
      hours: "Mon-Fri 7AM-9PM",
      services: ["Pathology", "Health Packages", "Corporate Wellness"],
      rating: 4.7,
      distance: "3.5 km",
      image: "fas fa-medical-kit",
      features: ["Home Collection", "Package Discounts", "Corporate Services"]
    },
    {
      id: 4,
      name: "Prime Health Center",
      address: "321 Care Street, Medical District",
      phone: "+1 234-567-8903",
      hours: "Mon-Sun 6AM-10PM",
      services: ["Full Body Checkup", "MRI", "CT Scan", "Pathology"],
      rating: 4.9,
      distance: "4.2 km",
      image: "fas fa-hospital-user",
      features: ["Advanced Imaging", "Specialist Consultation", "Emergency Care", "Valet Parking"]
    }
  ];

  const handleViewDetails = (lab) => {
    setSelectedLab(lab);
    setShowModal(true);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <Container>
          <h1>Find a Lab Near You</h1>
          <p>Locate diagnostic centers and laboratories in your area</p>
        </Container>
      </div>
      
      <Container className="my-5">
        {/* Search and Filter Section */}
        <Row className="mb-4">
          <Col lg={8}>
            <Form.Group>
              <Form.Control 
                type="text" 
                placeholder="Enter your location or pincode..." 
                size="lg"
              />
            </Form.Group>
          </Col>
          <Col lg={4}>
            <Button variant="primary" size="lg" className="w-100">
              <i className="fas fa-search me-2"></i>
              Search Labs
            </Button>
          </Col>
        </Row>

        {/* Results Header */}
        <Row className="mb-4">
          <Col>
            <h4>Found {labs.length} labs near you</h4>
            <p className="text-muted">Sorted by distance</p>
          </Col>
        </Row>

        {/* Lab Cards */}
        <Row>
          {labs.map((lab) => (
            <Col lg={6} key={lab.id} className="mb-4">
              <Card className="h-100 shadow-sm border-0">
                <Card.Body className="p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        <i className={`${lab.image} fa-2x text-primary`}></i>
                      </div>
                      <div>
                        <Card.Title className="mb-1">{lab.name}</Card.Title>
                        <div className="d-flex align-items-center">
                          <Badge bg="success" className="me-2">
                            <i className="fas fa-star me-1"></i>
                            {lab.rating}
                          </Badge>
                          <small className="text-muted">{lab.distance} away</small>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="mb-2">
                      <i className="fas fa-map-marker-alt text-primary me-2"></i>
                      {lab.address}
                    </p>
                    <p className="mb-2">
                      <i className="fas fa-phone text-primary me-2"></i>
                      {lab.phone}
                    </p>
                    <p className="mb-0">
                      <i className="fas fa-clock text-primary me-2"></i>
                      {lab.hours}
                    </p>
                  </div>

                  <div className="mb-3">
                    <h6 className="fw-bold mb-2">Services:</h6>
                    <div className="d-flex flex-wrap gap-1">
                      {lab.services.map((service, index) => (
                        <Badge key={index} bg="light" text="dark" className="small">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="d-flex gap-2">
                    <Button 
                      variant="outline-primary" 
                      className="flex-grow-1"
                      onClick={() => handleViewDetails(lab)}
                    >
                      View Details
                    </Button>
                    <Button 
                      as={Link}
                      to="/book-test"
                      variant="primary" 
                      className="flex-grow-1"
                    >
                      Book Test
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Quick Actions */}
        <Row className="mt-5">
          <Col lg={12}>
            <Card className="border-0 shadow-sm" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              <Card.Body className="py-4 text-white text-center">
                <h4>Need Help Finding the Right Lab?</h4>
                <p className="mb-3">Our customer service team is here to assist you</p>
                <div className="d-flex justify-content-center gap-3">
                  <Button as={Link} to="/contact" variant="light" className="px-4">
                    <i className="fas fa-phone me-2"></i>
                    Call Us
                  </Button>
                  <Button as={Link} to="/book-test" variant="outline-light" className="px-4">
                    <i className="fas fa-home me-2"></i>
                    Home Collection
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Lab Details Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedLab?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedLab && (
            <div>
              <Row>
                <Col md={6}>
                  <h6>Contact Information</h6>
                  <p className="mb-2">
                    <i className="fas fa-map-marker-alt text-primary me-2"></i>
                    {selectedLab.address}
                  </p>
                  <p className="mb-2">
                    <i className="fas fa-phone text-primary me-2"></i>
                    {selectedLab.phone}
                  </p>
                  <p className="mb-3">
                    <i className="fas fa-clock text-primary me-2"></i>
                    {selectedLab.hours}
                  </p>

                  <h6>Rating & Distance</h6>
                  <div className="d-flex gap-2 mb-3">
                    <Badge bg="success">
                      <i className="fas fa-star me-1"></i>
                      {selectedLab.rating} Rating
                    </Badge>
                    <Badge bg="info">{selectedLab.distance} away</Badge>
                  </div>
                </Col>
                <Col md={6}>
                  <h6>Available Services</h6>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {selectedLab.services.map((service, index) => (
                      <Badge key={index} bg="primary">
                        {service}
                      </Badge>
                    ))}
                  </div>

                  <h6>Features</h6>
                  <ul className="list-unstyled">
                    {selectedLab.features.map((feature, index) => (
                      <li key={index}>
                        <i className="fas fa-check text-success me-2"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Col>
              </Row>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button as={Link} to="/contact" variant="outline-primary">
            <i className="fas fa-phone me-2"></i>
            Call Lab
          </Button>
          <Button as={Link} to="/book-test" variant="primary">
            <i className="fas fa-calendar-plus me-2"></i>
            Book Test
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default FindLab;
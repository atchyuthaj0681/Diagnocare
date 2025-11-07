import React from 'react';
import { Container, Row, Col, Card, Button, Badge, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const RadiologyServices = () => {
  const radiologyServices = [
    {
      category: "Digital X-Ray",
      icon: "fas fa-x-ray",
      tests: [
        { name: "Chest X-Ray", price: "₹300", description: "Lung and heart imaging", preparation: "None", time: "Immediate" },
        { name: "Spine X-Ray", price: "₹350", description: "Spinal column imaging", preparation: "None", time: "Immediate" },
        { name: "Joint X-Ray", price: "₹300", description: "Bone and joint imaging", preparation: "None", time: "Immediate" },
        { name: "Abdomen X-Ray", price: "₹350", description: "Abdominal organ imaging", preparation: "None", time: "Immediate" }
      ]
    },
    {
      category: "Ultrasound",
      icon: "fas fa-wave-square",
      tests: [
        { name: "Ultrasound Abdomen", price: "₹800", description: "Abdominal organs scan", preparation: "Fasting 6 hours", time: "30 minutes" },
        { name: "Ultrasound Pelvis", price: "₹800", description: "Pelvic organs scan", preparation: "Full bladder", time: "30 minutes" },
        { name: "Pregnancy Scan", price: "₹1000", description: "Fetal development monitoring", preparation: "Full bladder", time: "30 minutes" },
        { name: "Carotid Doppler", price: "₹1200", description: "Neck blood vessel scan", preparation: "None", time: "45 minutes" }
      ]
    },
    {
      category: "CT Scan",
      icon: "fas fa-circle-notch",
      tests: [
        { name: "CT Head", price: "₹3500", description: "Brain and skull imaging", preparation: "None", time: "1 hour" },
        { name: "CT Chest", price: "₹4000", description: "Lung and heart detailed scan", preparation: "None", time: "1 hour" },
        { name: "CT Abdomen", price: "₹4500", description: "Abdominal organs scan", preparation: "Fasting 4 hours", time: "1 hour" },
        { name: "CT Spine", price: "₹4000", description: "Spinal cord imaging", preparation: "None", time: "1 hour" }
      ]
    },
    {
      category: "MRI",
      icon: "fas fa-magnet",
      tests: [
        { name: "MRI Brain", price: "₹8000", description: "Detailed brain imaging", preparation: "Remove metals", time: "45 minutes" },
        { name: "MRI Spine", price: "₹8500", description: "Spinal cord detailed scan", preparation: "Remove metals", time: "45 minutes" },
        { name: "MRI Joint", price: "₹7500", description: "Joint and soft tissue scan", preparation: "Remove metals", time: "45 minutes" },
        { name: "MRI Abdomen", price: "₹9000", description: "Abdominal organs scan", preparation: "Fasting 6 hours", time: "1 hour" }
      ]
    }
  ];

  const specialtyScans = [
    { name: "Mammography", price: "₹1200", description: "Breast cancer screening", icon: "fas fa-ribbon" },
    { name: "DEXA Scan", price: "₹1500", description: "Bone density measurement", icon: "fas fa-bone" },
    { name: "PET CT", price: "₹25000", description: "Cancer detection and staging", icon: "fas fa-search-plus" },
    { name: "Angiography", price: "₹15000", description: "Blood vessel imaging", icon: "fas fa-heart" }
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
        <Container>
          <h1>
            <i className="fas fa-x-ray me-3"></i>
            Radiology Services
          </h1>
          <p>Advanced medical imaging and diagnostic services</p>
        </Container>
      </div>

      {/* Services Content */}
      <Container className="py-5">
        {/* Overview Section */}
        <Row className="mb-5">
          <Col lg={8}>
            <h2>Advanced Medical Imaging</h2>
            <p className="lead">
              Our radiology department is equipped with state-of-the-art imaging equipment including digital X-ray, 
              ultrasound, CT scan, and MRI machines. We provide accurate diagnostic imaging services with experienced radiologists.
            </p>
            <div className="row">
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li><i className="fas fa-check text-success me-2"></i>Digital Imaging Technology</li>
                  <li><i className="fas fa-check text-success me-2"></i>Expert Radiologists</li>
                  <li><i className="fas fa-check text-success me-2"></i>Same Day Reports</li>
                </ul>
              </div>
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li><i className="fas fa-check text-success me-2"></i>Comfortable Environment</li>
                  <li><i className="fas fa-check text-success me-2"></i>Radiation Safety</li>
                  <li><i className="fas fa-check text-success me-2"></i>Emergency Services</li>
                </ul>
              </div>
            </div>
          </Col>
          <Col lg={4}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="service-icon mx-auto mb-3" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                  <i className="fas fa-x-ray"></i>
                </div>
                <h5>Quick Booking</h5>
                <p className="text-muted">Schedule your imaging test</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Imaging Services */}
        {radiologyServices.map((category, index) => (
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
                      <th>Scan Type</th>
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

        {/* Specialty Scans */}
        <Row className="mt-5">
          <Col lg={12}>
            <h3 className="mb-4">Specialty Imaging Services</h3>
          </Col>
          {specialtyScans.map((scan, index) => (
            <Col md={6} lg={3} key={index} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center p-4">
                  <div className="mb-3">
                    <i className={`${scan.icon} fa-3x text-primary`}></i>
                  </div>
                  <h5>{scan.name}</h5>
                  <p className="text-muted small">{scan.description}</p>
                  <h4 className="text-success mb-3">{scan.price}</h4>
                  <Button as={Link} to="/book-test" variant="primary" className="w-100">
                    Book Now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Imaging Packages */}
        <Row className="mt-5">
          <Col lg={12}>
            <h3 className="mb-4">Imaging Packages</h3>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <h5 className="text-primary">Basic Imaging</h5>
                <h3 className="text-success">₹1500</h3>
                <p className="text-muted">Chest X-Ray + Ultrasound Abdomen</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Package
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <h5 className="text-primary">Comprehensive Imaging</h5>
                <h3 className="text-success">₹5000</h3>
                <p className="text-muted">CT Chest + Abdomen + X-Ray</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Package
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <h5 className="text-primary">Premium Imaging</h5>
                <h3 className="text-success">₹12000</h3>
                <p className="text-muted">MRI Brain + Spine + CT Scan</p>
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
            <Card className="border-0 shadow-sm" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
              <Card.Body className="py-4 text-white text-center">
                <h4>Need Expert Radiological Consultation?</h4>
                <p className="mb-3">Our experienced radiologists provide accurate diagnosis</p>
                <div className="d-flex justify-content-center gap-3">
                  <Button as={Link} to="/contact" variant="light" className="px-4">
                    <i className="fas fa-phone me-2"></i>
                    Contact Us
                  </Button>
                  <Button as={Link} to="/book-test" variant="outline-light" className="px-4">
                    <i className="fas fa-calendar-plus me-2"></i>
                    Book Scan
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

export default RadiologyServices;
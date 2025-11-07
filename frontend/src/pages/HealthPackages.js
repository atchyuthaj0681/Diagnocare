import React from 'react';
import { Container, Row, Col, Card, Button, Badge, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HealthPackages = () => {
  const healthPackages = [
    {
      category: "Basic Health Packages",
      packages: [
        {
          name: "Essential Health Check",
          price: "₹1,500",
          originalPrice: "₹2,000",
          tests: 15,
          duration: "Half Day",
          includes: ["CBC", "Blood Sugar", "Lipid Profile", "Liver Function", "Kidney Function", "Thyroid", "Urine Analysis", "ECG"],
          suitableFor: "Adults 18-40 years",
          fasting: "12 hours",
          popular: false
        },
        {
          name: "Preventive Health Package",
          price: "₹2,200",
          originalPrice: "₹2,800",
          tests: 22,
          duration: "Half Day",
          includes: ["Essential Package", "Chest X-Ray", "Ultrasound Abdomen", "HbA1c", "Vitamin D", "B12", "Iron Studies"],
          suitableFor: "Adults 25-50 years",
          fasting: "12 hours",
          popular: true
        }
      ]
    },
    {
      category: "Comprehensive Health Packages",
      packages: [
        {
          name: "Executive Health Package",
          price: "₹3,500",
          originalPrice: "₹4,500",
          tests: 35,
          duration: "Full Day",
          includes: ["All Basic Tests", "CT Scan", "2D Echo", "Stress Test", "Pulmonary Function", "Ophthalmology", "ENT Checkup"],
          suitableFor: "Adults 35-60 years",
          fasting: "12 hours",
          popular: true
        },
        {
          name: "Master Health Package",
          price: "₹5,500",
          originalPrice: "₹7,000",
          tests: 50,
          duration: "Full Day",
          includes: ["Executive Package", "MRI", "Advanced Cardiac", "Cancer Markers", "Hormonal Profile", "Nutrition Analysis"],
          suitableFor: "Adults 40+ years",
          fasting: "12 hours",
          popular: false
        }
      ]
    },
    {
      category: "Specialized Health Packages",
      packages: [
        {
          name: "Women's Health Package",
          price: "₹2,800",
          originalPrice: "₹3,500",
          tests: 28,
          duration: "Half Day",
          includes: ["Basic Health", "Pap Smear", "Mammography", "Pelvic Ultrasound", "Hormonal Profile", "Bone Density", "Iron Studies"],
          suitableFor: "Women 25+ years",
          fasting: "12 hours",
          popular: true
        },
        {
          name: "Senior Citizen Package",
          price: "₹4,200",
          originalPrice: "₹5,200",
          tests: 42,
          duration: "Full Day",
          includes: ["Comprehensive Tests", "Cardiac Evaluation", "Diabetic Profile", "Kidney Function", "Eye Checkup", "Geriatric Assessment"],
          suitableFor: "Adults 60+ years",
          fasting: "12 hours",
          popular: false
        },
        {
          name: "Cardiac Health Package",
          price: "₹3,800",
          originalPrice: "₹4,800",
          tests: 25,
          duration: "Half Day",
          includes: ["ECG", "2D Echo", "Stress Test", "Lipid Profile", "Cardiac Enzymes", "Chest X-Ray", "Holter Monitoring"],
          suitableFor: "Adults with cardiac risk",
          fasting: "4 hours",
          popular: false
        }
      ]
    },
    {
      category: "Premium Health Packages",
      packages: [
        {
          name: "Platinum Health Package",
          price: "₹8,500",
          originalPrice: "₹11,000",
          tests: 65,
          duration: "2 Days",
          includes: ["All Comprehensive Tests", "Full Body MRI", "Advanced Cancer Screening", "Genetic Testing", "Nutritionist Consultation"],
          suitableFor: "All adults",
          fasting: "12 hours",
          popular: false
        },
        {
          name: "Corporate Wellness Package",
          price: "₹2,500",
          originalPrice: "₹3,200",
          tests: 30,
          duration: "Half Day",
          includes: ["Essential Health", "Occupational Health", "Stress Assessment", "Vision Test", "Hearing Test", "Fitness Evaluation"],
          suitableFor: "Corporate employees",
          fasting: "8 hours",
          popular: true
        }
      ]
    }
  ];

  const addOns = [
    { name: "Doctor Consultation", price: "₹500", icon: "fas fa-user-md" },
    { name: "Dietitian Consultation", price: "₹300", icon: "fas fa-apple-alt" },
    { name: "Home Collection", price: "₹200", icon: "fas fa-home" },
    { name: "Digital Reports", price: "₹100", icon: "fas fa-file-pdf" },
    { name: "Health Score Card", price: "₹150", icon: "fas fa-chart-bar" },
    { name: "Follow-up Call", price: "₹100", icon: "fas fa-phone" }
  ];

  return (
    <div className="page-container">
      {/* Page Header */}
      <div className="page-header" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
        <Container>
          <h1>
            <i className="fas fa-shield-alt me-3"></i>
            Health Packages
          </h1>
          <p>Comprehensive health check-up packages for preventive care</p>
        </Container>
      </div>

      {/* Services Content */}
      <Container className="py-5">
        {/* Overview Section */}
        <Row className="mb-5">
          <Col lg={8}>
            <h2>Preventive Healthcare Packages</h2>
            <p className="lead">
              Our comprehensive health packages are designed to detect health issues early and maintain your wellness. 
              Choose from a range of packages tailored for different age groups and specific health needs.
            </p>
            <div className="row">
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li><i className="fas fa-check text-success me-2"></i>Age-Specific Packages</li>
                  <li><i className="fas fa-check text-success me-2"></i>Gender-Specific Tests</li>
                  <li><i className="fas fa-check text-success me-2"></i>Early Disease Detection</li>
                </ul>
              </div>
              <div className="col-md-6">
                <ul className="list-unstyled">
                  <li><i className="fas fa-check text-success me-2"></i>Doctor Consultation Included</li>
                  <li><i className="fas fa-check text-success me-2"></i>Home Sample Collection</li>
                  <li><i className="fas fa-check text-success me-2"></i>Digital Health Reports</li>
                </ul>
              </div>
            </div>
          </Col>
          <Col lg={4}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="service-icon mx-auto mb-3" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h5>Book Package</h5>
                <p className="text-muted">Choose your health package</p>
                <Button as={Link} to="/book-test" variant="primary" className="w-100">
                  Book Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Health Packages */}
        {healthPackages.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-5">
            <h3 className="mb-4">
              <i className="fas fa-heartbeat me-2 text-primary"></i>
              {category.category}
            </h3>
            <Row>
              {category.packages.map((pkg, pkgIndex) => (
                <Col lg={6} key={pkgIndex} className="mb-4">
                  <Card className={`h-100 border-0 shadow-sm ${pkg.popular ? 'border-primary' : ''}`} style={{ position: 'relative' }}>
                    {pkg.popular && (
                      <Badge 
                        bg="primary" 
                        className="position-absolute top-0 start-50 translate-middle px-3 py-2"
                        style={{ zIndex: 1 }}
                      >
                        Most Popular
                      </Badge>
                    )}
                    <Card.Body className="p-4">
                      <div className="text-center mb-4">
                        <h4 className="text-primary">{pkg.name}</h4>
                        <div className="mb-2">
                          <span className="h2 text-success">{pkg.price}</span>
                          <span className="text-muted text-decoration-line-through ms-2">{pkg.originalPrice}</span>
                        </div>
                        <div className="text-muted">
                          <small>
                            <i className="fas fa-vial me-1"></i>{pkg.tests} Tests • 
                            <i className="fas fa-clock ms-2 me-1"></i>{pkg.duration}
                          </small>
                        </div>
                      </div>

                      <div className="mb-3">
                        <h6 className="fw-bold">Suitable For:</h6>
                        <p className="text-muted small">{pkg.suitableFor}</p>
                      </div>

                      <div className="mb-3">
                        <h6 className="fw-bold">Key Includes:</h6>
                        <div className="d-flex flex-wrap gap-1">
                          {pkg.includes.slice(0, 4).map((test, index) => (
                            <Badge key={index} bg="light" text="dark" className="small">
                              {test}
                            </Badge>
                          ))}
                          {pkg.includes.length > 4 && (
                            <Badge bg="secondary" className="small">
                              +{pkg.includes.length - 4} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="mb-4">
                        <small className="text-muted">
                          <i className="fas fa-utensils me-1"></i>
                          Fasting Required: {pkg.fasting}
                        </small>
                      </div>

                      <div className="d-grid">
                        <Button 
                          as={Link}
                          to="/book-test"
                          variant={pkg.popular ? "primary" : "outline-primary"}
                          size="lg"
                        >
                          <i className="fas fa-calendar-plus me-2"></i>
                          Book Package
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        ))}

        {/* Add-On Services */}
        <Row className="mt-5">
          <Col lg={12}>
            <h3 className="mb-4">
              <i className="fas fa-plus-circle me-2 text-primary"></i>
              Add-On Services
            </h3>
            <p className="text-muted mb-4">Enhance your health package with additional services</p>
          </Col>
          {addOns.map((addon, index) => (
            <Col md={6} lg={4} key={index} className="mb-3">
              <Card className="border-0 shadow-sm">
                <Card.Body className="p-3">
                  <div className="d-flex align-items-center">
                    <div className="me-3">
                      <i className={`${addon.icon} fa-2x text-primary`}></i>
                    </div>
                    <div className="flex-grow-1">
                      <h6 className="mb-1">{addon.name}</h6>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-success fw-bold">{addon.price}</span>
                        <Button variant="outline-primary" size="sm">
                          Add
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Package Comparison */}
        <Row className="mt-5">
          <Col lg={12}>
            <h3 className="mb-4">Why Choose Health Packages?</h3>
            <Row>
              <Col md={3} className="text-center mb-4">
                <div className="mb-3">
                  <i className="fas fa-percentage fa-3x text-primary"></i>
                </div>
                <h5>Save Up to 40%</h5>
                <p className="text-muted">Significant cost savings compared to individual tests</p>
              </Col>
              <Col md={3} className="text-center mb-4">
                <div className="mb-3">
                  <i className="fas fa-shield-virus fa-3x text-primary"></i>
                </div>
                <h5>Early Detection</h5>
                <p className="text-muted">Detect diseases in early stages for better treatment</p>
              </Col>
              <Col md={3} className="text-center mb-4">
                <div className="mb-3">
                  <i className="fas fa-user-md fa-3x text-primary"></i>
                </div>
                <h5>Expert Consultation</h5>
                <p className="text-muted">Doctor consultation included with every package</p>
              </Col>
              <Col md={3} className="text-center mb-4">
                <div className="mb-3">
                  <i className="fas fa-home fa-3x text-primary"></i>
                </div>
                <h5>Home Collection</h5>
                <p className="text-muted">Convenient sample collection at your doorstep</p>
              </Col>
            </Row>
          </Col>
        </Row>

        {/* CTA Section */}
        <Row className="mt-5">
          <Col lg={12}>
            <Card className="border-0 shadow-sm" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
              <Card.Body className="py-4 text-white text-center">
                <h4>Ready to Take Charge of Your Health?</h4>
                <p className="mb-3">Choose the right health package for you and your family</p>
                <div className="d-flex justify-content-center gap-3">
                  <Button as={Link} to="/contact" variant="light" className="px-4">
                    <i className="fas fa-phone me-2"></i>
                    Get Guidance
                  </Button>
                  <Button as={Link} to="/book-test" variant="outline-light" className="px-4">
                    <i className="fas fa-calendar-plus me-2"></i>
                    Book Package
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

export default HealthPackages;
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ServicesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const cardVariants = {
    hover: {
      y: -10,
      scale: 1.02,
      transition: { duration: 0.3 }
    }
  };

  const iconVariants = {
    hover: {
      rotate: [0, -10, 10, 0],
      scale: 1.1,
      transition: { duration: 0.5 }
    }
  };

  const services = [
    {
      icon: 'fas fa-tint',
      title: 'Pathology',
      description: 'Complete blood counts, sugar tests, liver function tests, and comprehensive blood analysis.',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      link: '/services/pathology'
    },
    {
      icon: 'fas fa-x-ray',
      title: 'Radiology',
      description: 'Digital X-rays, Ultrasounds, CT scans, MRI, and advanced medical imaging services.',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      link: '/services/radiology'
    },
    {
      icon: 'fas fa-heartbeat',
      title: 'Cardiology',
      description: 'ECG, Echo cardiography, stress tests, and comprehensive cardiac health evaluations.',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      link: '/services/cardiology'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Health Packages',
      description: 'Comprehensive health check-up packages for annual wellness and preventive care.',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      link: '/services/packages'
    }
  ];

  return (
    <section className="section-padding bg-light">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Row className="text-center mb-5">
            <Col>
              <motion.h2 
                variants={itemVariants}
                className="display-4 fw-bold mb-4"
              >
                Explore Our <span className="gradient-text">Services</span>
              </motion.h2>
              <motion.p 
                variants={itemVariants}
                className="fs-5 text-muted mx-auto"
                style={{ maxWidth: '600px' }}
              >
                Comprehensive diagnostic services with state-of-the-art technology 
                and expert medical professionals for accurate results.
              </motion.p>
            </Col>
          </Row>

          <Row className="g-4">
            {services.map((service, index) => (
              <Col key={index} lg={3} md={6} sm={12}>
                <motion.div
                  variants={itemVariants}
                  whileHover="hover"
                  className="h-100"
                >
                  <motion.div
                    variants={cardVariants}
                    className="service-card h-100 position-relative overflow-hidden"
                    style={{
                      background: 'white',
                      borderRadius: '15px',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                      border: 'none'
                    }}
                  >
                    {/* Background Gradient Overlay */}
                    <div 
                      className="position-absolute top-0 start-0 w-100 h-25 opacity-10"
                      style={{ background: service.color }}
                    ></div>

                    <div className="p-4 text-center position-relative">
                      <motion.div
                        variants={iconVariants}
                        whileHover="hover"
                        className="service-icon mb-3 mx-auto"
                        style={{
                          width: '80px',
                          height: '80px',
                          background: service.color,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontSize: '2rem'
                        }}
                      >
                        <i className={service.icon}></i>
                      </motion.div>

                      <h4 className="fw-bold mb-3 text-dark">{service.title}</h4>
                      <p className="text-muted mb-4" style={{ lineHeight: '1.6' }}>
                        {service.description}
                      </p>

                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button
                          as={Link}
                          to={service.link}
                          variant="outline-primary"
                          className="rounded-pill px-4 py-2 fw-semibold"
                          style={{
                            borderWidth: '2px',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          View Details
                          <i className="fas fa-arrow-right ms-2"></i>
                        </Button>
                      </motion.div>
                    </div>

                    {/* Hover Effect Overlay */}
                    <motion.div
                      className="position-absolute top-0 start-0 w-100 h-100 opacity-0"
                      style={{
                        background: service.color,
                        zIndex: -1
                      }}
                      whileHover={{ opacity: 0.05 }}
                      transition={{ duration: 0.3 }}
                    ></motion.div>
                  </motion.div>
                </motion.div>
              </Col>
            ))}
          </Row>

          {/* Call to Action */}
          <motion.div 
            variants={itemVariants}
            className="text-center mt-5"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                as={Link}
                to="/all-services"
                size="lg"
                className="btn-primary-custom px-5 py-3 fs-5 fw-bold rounded-pill"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.4)',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                <i className="fas fa-list me-3"></i>
                View All Services
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default ServicesSection;
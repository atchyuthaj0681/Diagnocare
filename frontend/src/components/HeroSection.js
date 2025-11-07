import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthService from '../services/authService';

const HeroSection = () => {
  const user = AuthService.getCurrentUser();
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const buttonVariants = {
    hover: { 
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: { 
      scale: 0.95,
      transition: { duration: 0.1 }
    }
  };

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="hero-section">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hero-content"
        >
          <Row className="align-items-center min-vh-100 py-5">
            <Col lg={6} className="text-center text-lg-start">
              <motion.h1 
                variants={itemVariants}
                className="display-3 fw-bold mb-4"
                style={{ 
                  color: 'white',
                  textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                Fast, Accurate Lab Tests.{' '}
                <span className="text-warning">
                  Your Results, Secured.
                </span>
              </motion.h1>
              
              <motion.p 
                variants={itemVariants}
                className="fs-5 mb-4 text-white-50"
                style={{ lineHeight: '1.6' }}
              >
                Book appointments at certified labs in Chennai, view your reports online, 
                and manage your health with confidence. Get accurate results from NABL certified laboratories.
              </motion.p>
              
              <motion.div 
                variants={itemVariants}
                className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start"
              >
                <motion.div
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Button
                    as={Link}
                    to={user ? "/book-test" : "/login"}
                    size="lg"
                    className="btn-primary-custom px-5 py-3 fs-5 fw-bold rounded-pill"
                    style={{
                      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                      border: 'none',
                      boxShadow: '0 8px 25px rgba(240, 147, 251, 0.4)',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}
                  >
                    <i className="fas fa-vial me-3"></i>
                    {user ? 'Book a Test Now' : 'Login to Book Test'}
                  </Button>
                </motion.div>
                
                <motion.div
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Button
                    as={Link}
                    to="/find-lab"
                    variant="outline-light"
                    size="lg"
                    className="px-5 py-3 fs-5 fw-bold rounded-pill"
                    style={{
                      borderWidth: '2px',
                      borderColor: 'white',
                      color: 'white',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}
                  >
                    <i className="fas fa-map-marker-alt me-3"></i>
                    Find a Center Near Me
                  </Button>
                </motion.div>
              </motion.div>

              {/* Quick Stats */}
              <motion.div 
                variants={itemVariants}
                className="row mt-5 text-center text-lg-start"
              >
                <div className="col-4">
                  <motion.h3 
                    className="fw-bold text-warning mb-1"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    500+
                  </motion.h3>
                  <p className="text-white-50 small">Tests Available</p>
                </div>
                <div className="col-4">
                  <motion.h3 
                    className="fw-bold text-warning mb-1"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    50+
                  </motion.h3>
                  <p className="text-white-50 small">Lab Centers</p>
                </div>
                <div className="col-4">
                  <motion.h3 
                    className="fw-bold text-warning mb-1"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  >
                    10K+
                  </motion.h3>
                  <p className="text-white-50 small">Happy Patients</p>
                </div>
              </motion.div>
            </Col>
            
            <Col lg={6} className="text-center">
              <motion.div
                variants={floatingVariants}
                animate="float"
                className="position-relative"
              >
                {/* Floating Medical Icons */}
                <div className="position-relative d-inline-block">
                  <motion.div
                    className="position-absolute"
                    style={{ top: '10%', left: '10%' }}
                    animate={{ 
                      rotate: 360,
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                      scale: { duration: 3, repeat: Infinity }
                    }}
                  >
                    <i className="fas fa-heartbeat text-warning fs-1"></i>
                  </motion.div>
                  
                  <motion.div
                    className="position-absolute"
                    style={{ top: '20%', right: '15%' }}
                    animate={{ 
                      y: [-20, 20, -20],
                      rotate: [-10, 10, -10]
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <i className="fas fa-stethoscope text-info fs-1"></i>
                  </motion.div>
                  
                  <motion.div
                    className="position-absolute"
                    style={{ bottom: '30%', left: '5%' }}
                    animate={{ 
                      scale: [1, 1.3, 1],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ 
                      duration: 5, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <i className="fas fa-vial text-success fs-1"></i>
                  </motion.div>
                  
                  <motion.div
                    className="position-absolute"
                    style={{ bottom: '10%', right: '20%' }}
                    animate={{ 
                      x: [-15, 15, -15],
                      y: [-10, 10, -10]
                    }}
                    transition={{ 
                      duration: 3.5, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <i className="fas fa-microscope text-primary fs-1"></i>
                  </motion.div>

                  {/* Central Medical Cross */}
                  <motion.div
                    className="bg-white rounded-circle p-5 shadow-lg d-inline-flex align-items-center justify-content-center"
                    style={{ width: '200px', height: '200px' }}
                    animate={{ 
                      scale: [1, 1.05, 1],
                      boxShadow: [
                        '0 10px 30px rgba(255,255,255,0.3)',
                        '0 20px 50px rgba(255,255,255,0.5)',
                        '0 10px 30px rgba(255,255,255,0.3)'
                      ]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <i className="fas fa-plus text-danger" style={{ fontSize: '4rem' }}></i>
                  </motion.div>
                </div>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
      
      {/* Scroll Indicator */}
      <motion.div
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <i className="fas fa-chevron-down text-white fs-3"></i>
      </motion.div>
    </section>
  );
};

export default HeroSection;
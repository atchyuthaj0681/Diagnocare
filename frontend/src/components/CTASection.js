import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CTASection = () => {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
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
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const buttonVariants = {
    hover: { 
      scale: 1.05,
      boxShadow: '0 10px 30px rgba(255,255,255,0.3)',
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
      rotate: [-5, 5, -5],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.section 
      className="cta-section section-padding position-relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <Container className="position-relative">
        <motion.div variants={containerVariants} className="cta-content">
          <Row className="align-items-center">
            <Col lg={8} className="text-center text-lg-start">
              <motion.h2 
                variants={itemVariants}
                className="display-4 fw-bold text-white mb-4"
              >
                Ready to Take the Next Step in Your{' '}
                <span className="text-warning">Health Journey?</span>
              </motion.h2>
              
              <motion.p 
                variants={itemVariants}
                className="fs-5 text-white-50 mb-4"
                style={{ lineHeight: '1.6' }}
              >
                Create a free account to book tests, manage appointments, 
                and track your results over time. Join thousands of satisfied patients 
                who trust DiagnoCare for their healthcare needs.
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
                    to="/register"
                    size="lg"
                    className="px-5 py-3 fs-5 fw-bold rounded-pill"
                    style={{
                      background: 'white',
                      color: '#667eea',
                      border: 'none',
                      boxShadow: '0 8px 25px rgba(255,255,255,0.2)',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}
                  >
                    <i className="fas fa-user-plus me-3"></i>
                    Create My Secure Account
                  </Button>
                </motion.div>
                
                <motion.div
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  <Button
                    as={Link}
                    to="/login"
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
                    <i className="fas fa-sign-in-alt me-3"></i>
                    Already Have an Account?
                  </Button>
                </motion.div>
              </motion.div>

              {/* Benefits List */}
              <motion.div 
                variants={itemVariants}
                className="mt-5"
              >
                <Row className="text-center text-lg-start">
                  <Col md={4} className="mb-3">
                    <motion.div
                      className="d-flex align-items-center justify-content-center justify-content-lg-start"
                      whileHover={{ scale: 1.05 }}
                    >
                      <i className="fas fa-check-circle text-success fs-4 me-3"></i>
                      <span className="text-white fw-semibold">Free Account Setup</span>
                    </motion.div>
                  </Col>
                  <Col md={4} className="mb-3">
                    <motion.div
                      className="d-flex align-items-center justify-content-center justify-content-lg-start"
                      whileHover={{ scale: 1.05 }}
                    >
                      <i className="fas fa-mobile-alt text-info fs-4 me-3"></i>
                      <span className="text-white fw-semibold">Mobile App Access</span>
                    </motion.div>
                  </Col>
                  <Col md={4} className="mb-3">
                    <motion.div
                      className="d-flex align-items-center justify-content-center justify-content-lg-start"
                      whileHover={{ scale: 1.05 }}
                    >
                      <i className="fas fa-headset text-warning fs-4 me-3"></i>
                      <span className="text-white fw-semibold">24/7 Support</span>
                    </motion.div>
                  </Col>
                </Row>
              </motion.div>
            </Col>

            <Col lg={4} className="text-center">
              <motion.div
                variants={floatingVariants}
                animate="float"
                className="position-relative"
              >
                {/* Floating Elements */}
                <motion.div
                  className="position-relative d-inline-block"
                  animate={{ 
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {/* Central Circle */}
                  <div
                    className="bg-white bg-opacity-10 rounded-circle p-5 d-inline-flex align-items-center justify-content-center backdrop-blur"
                    style={{ 
                      width: '200px', 
                      height: '200px',
                      backdropFilter: 'blur(10px)',
                      border: '2px solid rgba(255,255,255,0.2)'
                    }}
                  >
                    <i className="fas fa-rocket text-white" style={{ fontSize: '4rem' }}></i>
                  </div>

                  {/* Orbiting Icons */}
                  <motion.div
                    className="position-absolute"
                    style={{ top: '10%', left: '10%' }}
                    animate={{ 
                      rotate: 360
                    }}
                    transition={{ 
                      duration: 15, 
                      repeat: Infinity, 
                      ease: "linear" 
                    }}
                  >
                    <i className="fas fa-star text-yellow fs-2"></i>
                  </motion.div>
                  
                  <motion.div
                    className="position-absolute"
                    style={{ top: '15%', right: '10%' }}
                    animate={{ 
                      rotate: -360
                    }}
                    transition={{ 
                      duration: 20, 
                      repeat: Infinity, 
                      ease: "linear" 
                    }}
                  >
                    <i className="fas fa-heart text-red fs-2"></i>
                  </motion.div>
                  
                  <motion.div
                    className="position-absolute"
                    style={{ bottom: '20%', left: '5%' }}
                    animate={{ 
                      rotate: 360,
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                      scale: { duration: 4, repeat: Infinity }
                    }}
                  >
                    <i className="fas fa-shield-alt text-success fs-2"></i>
                  </motion.div>
                </motion.div>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>

      {/* Background Decorative Elements */}
      <motion.div
        className="position-absolute"
        style={{ top: '10%', left: '5%', opacity: 0.1 }}
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 30, 
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <i className="fas fa-dna text-white" style={{ fontSize: '6rem' }}></i>
      </motion.div>
      
      <motion.div
        className="position-absolute"
        style={{ bottom: '15%', right: '10%', opacity: 0.1 }}
        animate={{ 
          rotate: -360,
          y: [-20, 20, -20]
        }}
        transition={{ 
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <i className="fas fa-virus text-white" style={{ fontSize: '4rem' }}></i>
      </motion.div>
    </motion.section>
  );
};

export default CTASection;
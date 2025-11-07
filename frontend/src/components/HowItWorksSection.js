import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const HowItWorksSection = () => {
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

  const stepVariants = {
    hover: {
      y: -10,
      scale: 1.05,
      transition: { duration: 0.3 }
    }
  };

  const numberVariants = {
    hover: {
      rotate: [0, -10, 10, 0],
      scale: 1.1,
      transition: { duration: 0.5 }
    }
  };

  const steps = [
    {
      number: '1',
      icon: 'fas fa-search',
      title: 'Search & Select',
      description: 'Find your required test or nearest lab using our easy search feature.',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      number: '2',
      icon: 'fas fa-calendar-alt',
      title: 'Book Your Slot',
      description: 'Choose a convenient date and time that works best for your schedule.',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      number: '3',
      icon: 'fas fa-hospital',
      title: 'Visit the Lab',
      description: 'Provide your sample at our certified center with professional staff.',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      number: '4',
      icon: 'fas fa-file-medical',
      title: 'Access Report',
      description: 'Securely view and download your report from your personal dashboard.',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    }
  ];

  return (
    <section className="section-padding bg-white">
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
                Get Your Report in{' '}
                <span className="gradient-text">4 Simple Steps</span>
              </motion.h2>
              <motion.p 
                variants={itemVariants}
                className="fs-5 text-muted mx-auto"
                style={{ maxWidth: '600px' }}
              >
                Our streamlined process makes it easy to get the health tests you need 
                with minimal hassle and maximum convenience.
              </motion.p>
            </Col>
          </Row>

          <Row className="g-4 position-relative">
            {/* Connecting Line */}
            <div 
              className="position-absolute top-50 start-0 w-100 d-none d-lg-block"
              style={{
                height: '2px',
                background: 'linear-gradient(90deg, #667eea 0%, #f093fb 50%, #4facfe 75%, #43e97b 100%)',
                zIndex: 1,
                transform: 'translateY(-50%)'
              }}
            ></div>

            {steps.map((step, index) => (
              <Col key={index} lg={3} md={6} sm={12}>
                <motion.div
                  variants={itemVariants}
                  whileHover="hover"
                  className="h-100"
                >
                  <motion.div
                    variants={stepVariants}
                    className="step-card position-relative"
                    style={{
                      background: 'white',
                      borderRadius: '15px',
                      padding: '2rem',
                      textAlign: 'center',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
                      border: 'none',
                      zIndex: 2
                    }}
                  >
                    {/* Step Number */}
                    <motion.div
                      variants={numberVariants}
                      whileHover="hover"
                      className="step-number mx-auto mb-3"
                      style={{
                        width: '60px',
                        height: '60px',
                        background: step.color,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
                      }}
                    >
                      {step.number}
                    </motion.div>

                    {/* Step Icon */}
                    <motion.div
                      className="mb-3"
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                        delay: index * 0.5
                      }}
                    >
                      <i 
                        className={`${step.icon} fs-1`}
                        style={{
                          background: step.color,
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text'
                        }}
                      ></i>
                    </motion.div>

                    <h4 className="fw-bold mb-3 text-dark">{step.title}</h4>
                    <p className="text-muted mb-0" style={{ lineHeight: '1.6' }}>
                      {step.description}
                    </p>

                    {/* Hover Effect Overlay */}
                    <motion.div
                      className="position-absolute top-0 start-0 w-100 h-100 rounded-3 opacity-0"
                      style={{
                        background: step.color,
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

          {/* Additional Info */}
          <motion.div 
            variants={itemVariants}
            className="text-center mt-5"
          >
            <Row className="justify-content-center">
              <Col lg={8}>
                <div className="p-4 rounded-3 bg-light">
                  <h5 className="fw-bold text-primary mb-3">
                    <i className="fas fa-clock me-2"></i>
                    Quick Turnaround Time
                  </h5>
                  <p className="text-muted mb-0">
                    Most test results are available within 24-48 hours. 
                    Emergency tests can be processed within 2-4 hours.
                  </p>
                </div>
              </Col>
            </Row>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default HowItWorksSection;
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const TrustBar = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  const iconVariants = {
    hover: {
      scale: 1.1,
      rotate: [0, -10, 10, 0],
      transition: { duration: 0.5 }
    }
  };

  const trustItems = [
    {
      icon: 'fas fa-certificate',
      title: 'NABL Certified Labs',
      color: 'text-success'
    },
    {
      icon: 'fas fa-shield-alt',
      title: '100% Secure & Private Reports',
      color: 'text-primary'
    },
    {
      icon: 'fas fa-user-md',
      title: 'Doctor Verified Results',
      color: 'text-warning'
    }
  ];

  return (
    <motion.section 
      className="trust-bar py-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <Container>
        <Row className="align-items-center justify-content-center text-center">
          {trustItems.map((item, index) => (
            <Col key={index} lg={4} md={4} sm={12} className="mb-3 mb-lg-0">
              <motion.div
                variants={itemVariants}
                className="d-flex align-items-center justify-content-center"
              >
                <motion.div
                  variants={iconVariants}
                  whileHover="hover"
                  className={`${item.color} me-3`}
                  style={{ fontSize: '1.5rem' }}
                >
                  <i className={item.icon}></i>
                </motion.div>
                <span className="fw-semibold text-dark fs-6">
                  {item.title}
                </span>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </motion.section>
  );
};

export default TrustBar;
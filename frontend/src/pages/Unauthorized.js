import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Unauthorized = () => {
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="min-vh-100 d-flex align-items-center bg-light">
      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <Row className="justify-content-center">
            <Col lg={6} md={8}>
              <Card className="shadow-lg border-0 rounded-4 text-center">
                <Card.Body className="p-5">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <div 
                      className="bg-warning rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center"
                      style={{ width: '80px', height: '80px' }}
                    >
                      <i className="fas fa-exclamation-triangle text-white fs-1"></i>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <h2 className="fw-bold text-warning mb-3">Access Denied</h2>
                    <p className="text-muted fs-5 mb-4">
                      You don't have permission to access this page. 
                      Please contact your administrator if you believe this is an error.
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="d-flex flex-column flex-sm-row gap-3 justify-content-center"
                  >
                    <Button
                      as={Link}
                      to="/"
                      variant="primary"
                      className="btn-primary-custom px-4 py-2"
                    >
                      <i className="fas fa-home me-2"></i>
                      Go Home
                    </Button>
                    
                    <Button
                      onClick={() => window.history.back()}
                      variant="outline-secondary"
                      className="px-4 py-2"
                    >
                      <i className="fas fa-arrow-left me-2"></i>
                      Go Back
                    </Button>
                  </motion.div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default Unauthorized;
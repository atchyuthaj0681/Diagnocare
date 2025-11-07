import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const Footer = () => {
  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const linkVariants = {
    hover: { 
      scale: 1.05,
      color: '#667eea',
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.footer 
      className="bg-dark text-light py-5 mt-5"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      <Container>
        <Row className="gy-4">
          {/* Company Info */}
          <Col lg={3} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h5 className="fw-bold mb-3 gradient-text">
                <i className="fas fa-heartbeat me-2"></i>
                DiagnoCare
              </h5>
              <p className="text-muted mb-3">
                Your trusted partner for accurate and reliable diagnostic services. 
                We're committed to your health and well-being.
              </p>
              <div className="d-flex gap-3">
                <motion.a 
                  href="#" 
                  className="text-light"
                  variants={linkVariants}
                  whileHover="hover"
                >
                  <i className="fab fa-facebook-f fs-5"></i>
                </motion.a>
                <motion.a 
                  href="#" 
                  className="text-light"
                  variants={linkVariants}
                  whileHover="hover"
                >
                  <i className="fab fa-twitter fs-5"></i>
                </motion.a>
                <motion.a 
                  href="#" 
                  className="text-light"
                  variants={linkVariants}
                  whileHover="hover"
                >
                  <i className="fab fa-instagram fs-5"></i>
                </motion.a>
                <motion.a 
                  href="#" 
                  className="text-light"
                  variants={linkVariants}
                  whileHover="hover"
                >
                  <i className="fab fa-linkedin-in fs-5"></i>
                </motion.a>
              </div>
            </motion.div>
          </Col>

          {/* Company Links */}
          <Col lg={2} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h6 className="fw-bold mb-3 text-primary">Company</h6>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    About Us
                  </motion.a>
                </li>
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    Careers
                  </motion.a>
                </li>
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    Contact Us
                  </motion.a>
                </li>
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    For Partners
                  </motion.a>
                </li>
              </ul>
            </motion.div>
          </Col>

          {/* Services Links */}
          <Col lg={2} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h6 className="fw-bold mb-3 text-primary">Services</h6>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    Find a Lab
                  </motion.a>
                </li>
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    All Tests
                  </motion.a>
                </li>
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    Health Packages
                  </motion.a>
                </li>
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    Home Collection
                  </motion.a>
                </li>
              </ul>
            </motion.div>
          </Col>

          {/* Support Links */}
          <Col lg={2} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h6 className="fw-bold mb-3 text-primary">Support</h6>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    FAQs
                  </motion.a>
                </li>
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    How to Read Reports
                  </motion.a>
                </li>
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    Privacy Policy
                  </motion.a>
                </li>
                <li className="mb-2">
                  <motion.a 
                    href="#" 
                    className="text-muted text-decoration-none"
                    variants={linkVariants}
                    whileHover="hover"
                  >
                    Terms & Conditions
                  </motion.a>
                </li>
              </ul>
            </motion.div>
          </Col>

          {/* Contact Info */}
          <Col lg={3} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h6 className="fw-bold mb-3 text-primary">Contact Info</h6>
              <div className="mb-3">
                <i className="fas fa-map-marker-alt text-primary me-2"></i>
                <span className="text-muted">
                  123 Healthcare Street<br />
                  Chennai, Tamil Nadu 600001
                </span>
              </div>
              <div className="mb-3">
                <i className="fas fa-phone text-primary me-2"></i>
                <span className="text-muted">+91 98765 43210</span>
              </div>
              <div className="mb-3">
                <i className="fas fa-envelope text-primary me-2"></i>
                <span className="text-muted">info@diagnocare.com</span>
              </div>
              <div className="mb-3">
                <i className="fas fa-clock text-primary me-2"></i>
                <span className="text-muted">24/7 Customer Support</span>
              </div>
            </motion.div>
          </Col>
        </Row>

        <hr className="my-4 text-muted" />

        <Row className="align-items-center">
          <Col md={6}>
            <motion.p 
              className="text-muted mb-0"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              © 2024 DiagnoCare. All rights reserved.
            </motion.p>
          </Col>
          <Col md={6} className="text-md-end">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <span className="text-muted">
                <i className="fas fa-shield-alt text-success me-2"></i>
                NABL Certified | ISO 9001:2015
              </span>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </motion.footer>
  );
};

export default Footer;
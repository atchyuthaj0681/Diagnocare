import React, { useState, useEffect } from 'react';
import { Navbar as BSNavbar, Nav, Container, Button, NavDropdown } from 'react-bootstrap';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthService from '../services/authService';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const currentUser = AuthService.getCurrentUser();
    setUser(currentUser);
  }, [location.pathname]);

  const handleLogout = () => {
    AuthService.logout();
    setUser(null);
    navigate('/');
  };

  const getDashboardRoute = (role) => {
    // Handle both ROLE_ prefixed and non-prefixed roles
    const normalizedRole = role?.replace('ROLE_', '');
    switch (normalizedRole) {
      case 'ADMIN':
        return '/admin/dashboard';
      case 'DOCTOR':
        return '/doctor/dashboard';
      case 'PATIENT':
        return '/patient/dashboard';
      default:
        return '/';
    }
  };

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={navVariants}
    >
      <BSNavbar 
        expand="lg" 
        fixed="top"
        className="py-3 bg-white shadow-lg"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid #e0e0e0'
        }}
      >
        <Container>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <BSNavbar.Brand 
              as={Link} 
              to="/" 
              className="fs-2 fw-bold gradient-text text-primary"
              style={{
                textDecoration: 'none',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              <i className="fas fa-heartbeat me-2"></i>
              DiagnoCare
            </BSNavbar.Brand>
          </motion.div>

          <BSNavbar.Toggle 
            aria-controls="basic-navbar-nav"
            className="text-dark"
          />
          
          <BSNavbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto">
              <motion.div whileHover={{ scale: 1.1 }} className="mx-2">
                <Nav.Link 
                  as={Link} 
                  to="/find-lab" 
                  className="fw-600 px-3 text-dark hover-primary"
                >
                  Find a Lab
                </Nav.Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.1 }} className="mx-2">
                <Nav.Link 
                  as={Link} 
                  to="/tests" 
                  className="fw-600 px-3 text-dark hover-primary"
                >
                  Tests & Packages
                </Nav.Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.1 }} className="mx-2">
                <Nav.Link 
                  as={Link} 
                  to="/about" 
                  className="fw-600 px-3 text-dark hover-primary"
                >
                  About Us
                </Nav.Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.1 }} className="mx-2">
                <Nav.Link 
                  as={Link} 
                  to="/contact" 
                  className="fw-600 px-3 text-dark hover-primary"
                >
                  Contact
                </Nav.Link>
              </motion.div>
            </Nav>

            <Nav className="ms-auto align-items-center">
              {user ? (
                // Authenticated user navigation
                <>
                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }}
                    className="me-3"
                  >
                    <Button
                      as={Link}
                      to="/book-test"
                      className="btn-primary-custom px-4 py-2 fw-600 rounded-pill"
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                      }}
                    >
                      <i className="fas fa-vial me-2"></i>
                      Book a Test
                    </Button>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }}
                    className="me-3"
                  >
                    <Button
                      as={Link}
                      to={getDashboardRoute(user.role)}
                      variant="outline-primary"
                      className="px-4 py-2 fw-600 rounded-pill btn-outline-custom"
                    >
                      <i className="fas fa-tachometer-alt me-2"></i>
                      Dashboard
                    </Button>
                  </motion.div>

                  <NavDropdown 
                    title={
                      <span className="text-dark">
                        <i className="fas fa-user-circle me-2"></i>
                        {user.firstName}
                      </span>
                    } 
                    id="user-dropdown"
                    className="me-2"
                  >
                    <NavDropdown.Item as={Link} to={getDashboardRoute(user.role)}>
                      <i className="fas fa-tachometer-alt me-2"></i>
                      My Dashboard
                    </NavDropdown.Item>
                    <NavDropdown.Item href="#profile">
                      <i className="fas fa-user-edit me-2"></i>
                      Profile Settings
                    </NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item onClick={handleLogout}>
                      <i className="fas fa-sign-out-alt me-2"></i>
                      Logout
                    </NavDropdown.Item>
                  </NavDropdown>
                </>
              ) : (
                // Unauthenticated user navigation
                <>
                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }}
                    className="me-3"
                  >
                    <Button
                      as={Link}
                      to="/login"
                      variant="outline-primary"
                      className="px-4 py-2 fw-600 rounded-pill btn-outline-custom"
                      style={{
                        borderColor: 'var(--primary-color)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <i className="fas fa-sign-in-alt me-2"></i>
                      Login
                    </Button>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.05 }} 
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      as={Link}
                      to="/register"
                      className="btn-primary-custom px-4 py-2 fw-600 rounded-pill"
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                      }}
                    >
                      <i className="fas fa-user-plus me-2"></i>
                      Register
                    </Button>
                  </motion.div>
                </>
              )}
            </Nav>
          </BSNavbar.Collapse>
        </Container>
      </BSNavbar>
    </motion.div>
  );
};

export default Navbar;
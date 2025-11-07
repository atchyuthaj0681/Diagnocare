import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthService from '../services/authService';

const Login = () => {
  const [formData, setFormData] = useState({
    usernameOrEmail: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await AuthService.login(formData);

      if (response.token) {
        // Redirect all users to home page after successful login
        navigate('/');
      }
    } catch (error) {
      setError(
        error.response?.data?.message || 
        error.response?.data || 
        error.message ||
        'Login failed. Please check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-vh-100 d-flex align-items-center bg-light pt-5">
      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <Row className="justify-content-center">
            <Col lg={5} md={7}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="shadow-lg border-0 rounded-4">
                  <Card.Body className="p-5">
                    {/* Header */}
                    <div className="text-center mb-4">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                      >
                        <div 
                          className="bg-primary rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center"
                          style={{ width: '60px', height: '60px' }}
                        >
                          <i className="fas fa-sign-in-alt text-white fs-3"></i>
                        </div>
                      </motion.div>
                      <h2 className="fw-bold gradient-text">Welcome Back</h2>
                      <p className="text-muted">Sign in to your DiagnoCare account</p>
                    </div>

                    {/* Error Alert */}
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <Alert variant="danger" className="mb-3">
                          <i className="fas fa-exclamation-triangle me-2"></i>
                          {error}
                        </Alert>
                      </motion.div>
                    )}

                    {/* Login Form */}
                    <Form onSubmit={handleSubmit}>
                      <motion.div
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-semibold">
                            <i className="fas fa-user me-2 text-primary"></i>
                            Username or Email
                          </Form.Label>
                          <Form.Control
                            type="text"
                            name="usernameOrEmail"
                            value={formData.usernameOrEmail}
                            onChange={handleChange}
                            placeholder="Enter your username or email"
                            className="form-control-custom"
                            required
                          />
                        </Form.Group>
                      </motion.div>

                      <motion.div
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-semibold">
                            <i className="fas fa-lock me-2 text-primary"></i>
                            Password
                          </Form.Label>
                          <div className="position-relative">
                            <Form.Control
                              type={showPassword ? "text" : "password"}
                              name="password"
                              value={formData.password}
                              onChange={handleChange}
                              placeholder="Enter your password"
                              className="form-control-custom pe-5"
                              required
                            />
                            <Button
                              variant="link"
                              className="position-absolute end-0 top-50 translate-middle-y text-muted"
                              style={{ border: 'none', background: 'none' }}
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </Button>
                          </div>
                        </Form.Group>
                      </motion.div>

                      <motion.div
                        initial={{ x: -30, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <div className="d-flex justify-content-between align-items-center mb-4">
                          <Form.Check 
                            type="checkbox" 
                            label="Remember me" 
                            className="text-muted"
                          />
                          <Link 
                            to="/forgot-password" 
                            className="text-primary text-decoration-none"
                          >
                            Forgot password?
                          </Link>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                      >
                        <Button
                          type="submit"
                          className="btn-primary-custom w-100 py-3 fs-5 fw-bold"
                          disabled={loading}
                        >
                          {loading ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2"></span>
                              Signing In...
                            </>
                          ) : (
                            <>
                              <i className="fas fa-sign-in-alt me-2"></i>
                              Sign In
                            </>
                          )}
                        </Button>
                      </motion.div>
                    </Form>

                    {/* Divider */}
                    <div className="text-center my-4">
                      <span className="text-muted">or</span>
                    </div>

                    {/* Register Link */}
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      className="text-center"
                    >
                      <p className="text-muted mb-2">Don't have an account?</p>
                      <Button
                        as={Link}
                        to="/register"
                        variant="outline-primary"
                        className="btn-outline-custom px-4 py-2"
                      >
                        <i className="fas fa-user-plus me-2"></i>
                        Create New Account
                      </Button>
                    </motion.div>

                    {/* Demo Credentials */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="mt-4 p-3 bg-light rounded-3"
                    >
                      <h6 className="fw-bold text-primary mb-2">Demo Credentials:</h6>
                      <div className="small text-muted mb-2">
                        <div><strong>Admin:</strong> admin / admin123</div>
                        <div><strong>Doctor:</strong> doctor / doctor123</div>
                        <div><strong>Patient:</strong> patient / patient123</div>
                      </div>
                      <div className="d-flex gap-2 flex-wrap">
                        <Button 
                          size="sm" 
                          variant="outline-primary"
                          onClick={() => setFormData({usernameOrEmail: 'admin', password: 'admin123'})}
                        >
                          Fill Admin
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline-success"
                          onClick={() => setFormData({usernameOrEmail: 'doctor', password: 'doctor123'})}
                        >
                          Fill Doctor
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline-info"
                          onClick={() => setFormData({usernameOrEmail: 'patient', password: 'patient123'})}
                        >
                          Fill Patient
                        </Button>
                      </div>
                    </motion.div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default Login;
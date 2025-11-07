import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, ProgressBar } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    dateOfBirth: '',
    gender: '',
    role: 'PATIENT',
    licenseNumber: '',
    specialization: '',
    agreeToTerms: false
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [step, setStep] = useState(1);
  
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 }
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (/[a-z]/.test(password)) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) strength += 25;
    return strength;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData({
      ...formData,
      [name]: newValue
    });

    if (name === 'password') {
      setPasswordStrength(checkPasswordStrength(value));
    }

    setError('');
  };

  const validateStep1 = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.username) {
      setError('Please fill in all required fields');
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    
    return true;
  };

  const validateStep2 = () => {
    if (!formData.password || !formData.confirmPassword) {
      setError('Please fill in both password fields');
      return false;
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    
    if (passwordStrength < 75) {
      setError('Password is too weak. Please use a stronger password.');
      return false;
    }
    
    return true;
  };

  const validateStep3 = () => {
    if (!formData.phoneNumber || !formData.dateOfBirth || !formData.gender) {
      setError('Please fill in all required fields');
      return false;
    }
    
    if (formData.role === 'DOCTOR' && !formData.licenseNumber) {
      setError('Medical license number is required for doctor registration');
      return false;
    }
    
    if (!formData.agreeToTerms) {
      setError('Please agree to the terms and conditions');
      return false;
    }
    
    return true;
  };

  const nextStep = () => {
    setError('');
    
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const prevStep = () => {
    setError('');
    setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep3()) return;
    
    setLoading(true);
    setError('');

    try {
      const registrationData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        username: formData.username,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        role: formData.role
      };

      // Add license number and specialization for doctors
      if (formData.role === 'DOCTOR') {
        if (formData.licenseNumber) {
          registrationData.licenseNumber = formData.licenseNumber;
        }
        if (formData.specialization) {
          registrationData.specialization = formData.specialization;
        }
      }

      const response = await axios.post('http://localhost:8080/api/auth/signup', registrationData, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: false
      });

      setSuccess('Registration successful! Please check your email for verification.');
      setTimeout(() => {
        navigate('/login');
      }, 3000);

    } catch (error) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response);
      
      let errorMessage = 'Registration failed. Please try again.';
      
      if (error.response?.status === 403) {
        errorMessage = 'Access denied. Please check your information and try again.';
      } else if (error.response?.status === 401) {
        errorMessage = 'Authentication error. Please try registering again.';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data) {
        errorMessage = error.response.data;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 25) return 'danger';
    if (passwordStrength < 50) return 'warning';
    if (passwordStrength < 75) return 'info';
    return 'success';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength < 25) return 'Weak';
    if (passwordStrength < 50) return 'Fair';
    if (passwordStrength < 75) return 'Good';
    return 'Strong';
  };

  const renderStep1 = () => (
    <motion.div
      variants={stepVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <h4 className="mb-4 text-primary">Personal Information</h4>
      
      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-user me-2 text-primary"></i>
              First Name *
            </Form.Label>
            <Form.Control
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Enter your first name"
              className="form-control-custom"
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-user me-2 text-primary"></i>
              Last Name *
            </Form.Label>
            <Form.Control
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Enter your last name"
              className="form-control-custom"
              required
            />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3">
        <Form.Label className="fw-semibold">
          <i className="fas fa-at me-2 text-primary"></i>
          Email Address *
        </Form.Label>
        <Form.Control
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          className="form-control-custom"
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className="fw-semibold">
          <i className="fas fa-user-circle me-2 text-primary"></i>
          Username *
        </Form.Label>
        <Form.Control
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Choose a username"
          className="form-control-custom"
          required
        />
      </Form.Group>

      <Form.Group className="mb-4">
        <Form.Label className="fw-semibold">
          <i className="fas fa-user-tag me-2 text-primary"></i>
          Account Type
        </Form.Label>
        <Form.Select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="form-control-custom"
        >
          <option value="PATIENT">Patient</option>
          <option value="DOCTOR">Doctor</option>
        </Form.Select>
      </Form.Group>

      <Button 
        onClick={nextStep}
        className="btn-primary w-100 py-3"
        size="lg"
      >
        Next Step
        <i className="fas fa-arrow-right ms-2"></i>
      </Button>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      variants={stepVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <h4 className="mb-4 text-primary">Security Information</h4>
      
      <Form.Group className="mb-3">
        <Form.Label className="fw-semibold">
          <i className="fas fa-lock me-2 text-primary"></i>
          Password *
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
            className="position-absolute top-50 end-0 translate-middle-y border-0 text-muted"
            onClick={() => setShowPassword(!showPassword)}
          >
            <i className={showPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
          </Button>
        </div>
        <div className="mt-2">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <small className="text-muted">Password strength</small>
            <small className={`text-${getPasswordStrengthColor()}`}>
              {getPasswordStrengthText()}
            </small>
          </div>
          <div className="progress" style={{ height: '4px' }}>
            <div
              className={`progress-bar bg-${getPasswordStrengthColor()}`}
              style={{ width: `${passwordStrength}%` }}
            ></div>
          </div>
        </div>
      </Form.Group>

      <Form.Group className="mb-4">
        <Form.Label className="fw-semibold">
          <i className="fas fa-lock me-2 text-primary"></i>
          Confirm Password *
        </Form.Label>
        <div className="position-relative">
          <Form.Control
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            className="form-control-custom pe-5"
            required
          />
          <Button
            variant="link"
            className="position-absolute top-50 end-0 translate-middle-y border-0 text-muted"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <i className={showConfirmPassword ? "fas fa-eye-slash" : "fas fa-eye"}></i>
          </Button>
        </div>
      </Form.Group>

      <div className="d-flex gap-3">
        <Button 
          variant="outline-secondary"
          onClick={prevStep}
          className="flex-fill py-3"
          size="lg"
        >
          <i className="fas fa-arrow-left me-2"></i>
          Previous
        </Button>
        <Button 
          onClick={nextStep}
          className="btn-primary flex-fill py-3"
          size="lg"
        >
          Next Step
          <i className="fas fa-arrow-right ms-2"></i>
        </Button>
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      variants={stepVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <h4 className="mb-4 text-primary">Additional Information</h4>
      
      <Form.Group className="mb-3">
        <Form.Label className="fw-semibold">
          <i className="fas fa-phone me-2 text-primary"></i>
          Phone Number *
        </Form.Label>
        <Form.Control
          type="tel"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          placeholder="Enter your phone number"
          className="form-control-custom"
          required
        />
      </Form.Group>

      {formData.role === 'DOCTOR' && (
        <Form.Group className="mb-3">
          <Form.Label className="fw-semibold">
            <i className="fas fa-id-card me-2 text-primary"></i>
            Medical License Number *
          </Form.Label>
          <Form.Control
            type="text"
            name="licenseNumber"
            value={formData.licenseNumber}
            onChange={handleChange}
            placeholder="Enter your medical license number"
            className="form-control-custom"
            required
          />
        </Form.Group>
      )}

      {formData.role === 'DOCTOR' && (
        <Form.Group className="mb-3">
          <Form.Label className="fw-semibold">
            <i className="fas fa-stethoscope me-2 text-primary"></i>
            Specialization *
          </Form.Label>
          <Form.Select
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            className="form-control-custom"
            required
          >
            <option value="">Select Specialization</option>
            <option value="GENERAL_MEDICINE">General Medicine</option>
            <option value="CARDIOLOGY">Cardiology</option>
            <option value="DERMATOLOGY">Dermatology</option>
            <option value="NEUROLOGY">Neurology</option>
            <option value="ORTHOPEDICS">Orthopedics</option>
            <option value="PEDIATRICS">Pediatrics</option>
            <option value="PSYCHIATRY">Psychiatry</option>
            <option value="GYNECOLOGY">Gynecology</option>
            <option value="UROLOGY">Urology</option>
            <option value="OPHTHALMOLOGY">Ophthalmology</option>
            <option value="ENT">ENT (Ear, Nose & Throat)</option>
            <option value="RADIOLOGY">Radiology</option>
            <option value="ANESTHESIOLOGY">Anesthesiology</option>
            <option value="PATHOLOGY">Pathology</option>
            <option value="OTHER">Other</option>
          </Form.Select>
        </Form.Group>
      )}

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-calendar me-2 text-primary"></i>
              Date of Birth *
            </Form.Label>
            <Form.Control
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="form-control-custom"
              required
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">
              <i className="fas fa-venus-mars me-2 text-primary"></i>
              Gender *
            </Form.Label>
            <Form.Select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="form-control-custom"
              required
            >
              <option value="">Select Gender</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-4">
        <Form.Check
          type="checkbox"
          name="agreeToTerms"
          checked={formData.agreeToTerms}
          onChange={handleChange}
          label={
            <span>
              I agree to the{' '}
              <Link to="/terms" className="text-primary">
                Terms and Conditions
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-primary">
                Privacy Policy
              </Link>
            </span>
          }
          required
        />
      </Form.Group>

      <div className="d-flex gap-3">
        <Button 
          variant="outline-secondary"
          onClick={prevStep}
          className="flex-fill py-3"
          size="lg"
        >
          <i className="fas fa-arrow-left me-2"></i>
          Previous
        </Button>
        <Button 
          type="submit"
          className="btn-primary flex-fill py-3"
          size="lg"
          disabled={loading}
        >
          {loading ? (
            <>
              <i className="fas fa-spinner fa-spin me-2"></i>
              Creating Account...
            </>
          ) : (
            <>
              <i className="fas fa-user-check me-2"></i>
              Create Account
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );

  return (
    <section className="min-vh-100 d-flex align-items-center bg-light pt-5">
      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <Row className="justify-content-center">
            <Col lg={7} md={9}>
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
                          <i className="fas fa-user-plus text-white fs-3"></i>
                        </div>
                      </motion.div>
                      <h2 className="fw-bold gradient-text">Create Account</h2>
                      <p className="text-muted">Join DiagnoCare for better healthcare</p>
                    </div>

                    {/* Progress Indicator */}
                    <div className="mb-4">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <small className="text-muted">Step {step} of 3</small>
                        <small className="text-muted">{Math.round((step / 3) * 100)}% Complete</small>
                      </div>
                      <div className="progress" style={{ height: '6px' }}>
                        <div
                          className="progress-bar bg-primary"
                          style={{ width: `${(step / 3) * 100}%` }}
                        ></div>
                      </div>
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

                    {/* Success Alert */}
                    {success && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <Alert variant="success" className="mb-3">
                          <i className="fas fa-check-circle me-2"></i>
                          {success}
                        </Alert>
                      </motion.div>
                    )}

                    {/* Registration Form */}
                    <Form onSubmit={handleSubmit}>
                      {step === 1 && renderStep1()}
                      {step === 2 && renderStep2()}
                      {step === 3 && renderStep3()}
                    </Form>

                    {/* Login Link */}
                    <motion.div
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      className="text-center mt-4"
                    >
                      <p className="text-muted mb-2">Already have an account?</p>
                      <Button
                        as={Link}
                        to="/login"
                        variant="outline-primary"
                        className="btn-outline-custom px-4 py-2"
                      >
                        <i className="fas fa-sign-in-alt me-2"></i>
                        Sign In Instead
                      </Button>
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

export default Register;
import axios from 'axios';

// Create axios instance with base configuration
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token is invalid or expired - only clear storage, don't force redirect
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Let the component handle the redirect by checking authentication state
    }
    return Promise.reject(error);
  }
);

class AuthService {
  // Login user
  async login(credentials) {
    try {
      const response = await API.post('/api/auth/login', credentials);
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data));
      }
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Register user
  async register(userData) {
    try {
      const response = await API.post('/api/auth/register', userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Logout user
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Don't force redirect - let React handle the state change
  }

  // Get current user
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }

  // Check if user is logged in
  isLoggedIn() {
    const token = localStorage.getItem('token');
    const user = this.getCurrentUser();
    return !!(token && user);
  }

  // Get user role
  getUserRole() {
    const user = this.getCurrentUser();
    if (user && user.role) {
      return user.role;
    }
    // Fallback for old format
    if (user && user.roles && user.roles.length > 0) {
      return user.roles[0];
    }
    return null;
  }

  // Check if user has specific role
  hasRole(role) {
    const userRole = this.getUserRole();
    if (!userRole) return false;
    
    // Handle both ROLE_ prefixed and plain roles
    const normalizedUserRole = userRole.replace('ROLE_', '');
    const normalizedRequiredRole = role.replace('ROLE_', '');
    
    return normalizedUserRole.toLowerCase() === normalizedRequiredRole.toLowerCase();
  }

  // Get auth token
  getToken() {
    return localStorage.getItem('token');
  }

  // Refresh token (if implemented on backend)
  async refreshToken() {
    try {
      const response = await API.post('/api/auth/refresh');
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        return response.data.token;
      }
    } catch (error) {
      this.logout();
      throw error;
    }
  }

  // Forgot password
  async forgotPassword(email) {
    try {
      const response = await API.post('/api/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Reset password
  async resetPassword(token, newPassword) {
    try {
      const response = await API.post('/api/auth/reset-password', {
        token,
        password: newPassword
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Update profile
  async updateProfile(profileData) {
    try {
      const response = await API.put('/api/auth/profile', profileData);
      
      // Update user in localStorage
      const currentUser = this.getCurrentUser();
      const updatedUser = { ...currentUser, ...response.data };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  // Change password
  async changePassword(currentPassword, newPassword) {
    try {
      const response = await API.post('/api/auth/change-password', {
        currentPassword,
        newPassword
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

// Export singleton instance
const authService = new AuthService();
export default authService;

// Export API instance for other services
export { API };
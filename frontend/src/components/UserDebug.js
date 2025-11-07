import React from 'react';
import authService from '../services/authService';

const UserDebug = () => {
  const user = authService.getCurrentUser();
  const userRole = authService.getUserRole();
  const isLoggedIn = authService.isLoggedIn();

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: 'rgba(0,0,0,0.8)', 
      color: 'white', 
      padding: '10px', 
      borderRadius: '5px',
      fontSize: '12px',
      zIndex: 9999,
      maxWidth: '300px'
    }}>
      <h6>Debug Info:</h6>
      <p><strong>Logged In:</strong> {isLoggedIn ? 'Yes' : 'No'}</p>
      <p><strong>User Role:</strong> {userRole || 'None'}</p>
      <p><strong>Has ADMIN:</strong> {authService.hasRole('ADMIN') ? 'Yes' : 'No'}</p>
      <p><strong>Has DOCTOR:</strong> {authService.hasRole('DOCTOR') ? 'Yes' : 'No'}</p>
      <p><strong>Has PATIENT:</strong> {authService.hasRole('PATIENT') ? 'Yes' : 'No'}</p>
      <details>
        <summary>Full User Data:</summary>
        <pre style={{ fontSize: '10px', overflow: 'auto', maxHeight: '200px' }}>
          {JSON.stringify(user, null, 2)}
        </pre>
      </details>
    </div>
  );
};

export default UserDebug;
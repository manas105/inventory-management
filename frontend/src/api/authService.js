import { BASE_URL } from './api';

// Get the authentication token from localStorage
export const getAuthToken = () => {
  return localStorage.getItem('pos-token');
};

// Get headers with authorization token
export const getAuthHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!getAuthToken();
};

// Get user role from token
export const getUserRole = () => {
  const token = getAuthToken();
  if (!token) return null;
  
  try {
    // Decode the JWT token to get the payload
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(window.atob(base64));
    return payload.role || null;
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
};

// Logout user
export const logout = () => {
  localStorage.removeItem('pos-token');
  localStorage.removeItem('pos-user');
  // Redirect to login page
  window.location.href = `${BASE_URL}/login`;
};
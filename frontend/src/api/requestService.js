import axios from 'axios';
import { getAuthHeaders } from './authService';

import { BASE_URL } from './api';
const API_URL = BASE_URL + '/api/requests';

export const getRequests = async () => {
  try {
    console.log('Auth headers:', getAuthHeaders()); // Log headers being sent
    const response = await axios.get(API_URL, { 
      headers: getAuthHeaders(),
      withCredentials: true // Ensure cookies are sent with the request
    });
    console.log('API Response:', response); // Log full response
    return response.data;
  } catch (error) {
    console.error('Error details:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      headers: error.config?.headers
    });
    throw error;
  }
};

export const getMyRequests = async () => {
  try {
    console.log('Auth headers:', getAuthHeaders()); // Log headers being sent
    const response = await axios.get(`${API_URL}/my-requests`, { 
      headers: getAuthHeaders(),
      withCredentials: true // Ensure cookies are sent with the request
    });
    console.log('API Response:', response); // Log full response
    return response.data;
  } catch (error) {
    console.error('Error details:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      headers: error.config?.headers
    });
    throw error;
  }
};

export const updateRequestStatus = async (requestId, status, notes = '') => {
  try {
    console.log('Auth headers:', getAuthHeaders()); // Log headers being sent
    const response = await axios.put(
      `${API_URL}/${requestId}/status`,
      { status, notes },
      { 
        headers: getAuthHeaders(),
        withCredentials: true // Ensure cookies are sent with the request
      }
    );
    console.log('API Response:', response); // Log full response
    return response.data;
  } catch (error) {
    console.error('Error details:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      headers: error.config?.headers
    });
    throw error;
  }
};

export const assignRequest = async (requestId, adminId) => {
  try {
    console.log('Auth headers:', getAuthHeaders()); // Log headers being sent
    const response = await axios.put(
      `${API_URL}/${requestId}/assign`,
      { adminId },
      { 
        headers: getAuthHeaders(),
        withCredentials: true // Ensure cookies are sent with the request
      }
    );
    console.log('API Response:', response); // Log full response
    return response.data;
  } catch (error) {
    console.error('Error details:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      headers: error.config?.headers
    });
    throw error;
  }
};

export const createRequest = async (requestData) => {
  try {
    console.log('Auth headers:', getAuthHeaders()); // Log headers being sent
    const response = await axios.post(
      API_URL,
      requestData,
      { 
        headers: getAuthHeaders(),
        withCredentials: true // Ensure cookies are sent with the request
      }
    );
    console.log('API Response:', response); // Log full response
    return response.data;
  } catch (error) {
    console.error('Error details:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      headers: error.config?.headers
    });
    throw error;
  }
};

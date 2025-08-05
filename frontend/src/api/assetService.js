import axios from 'axios';
import { getAuthHeaders } from './authService';
import { BASE_URL } from './api';

// Add new asset
export const addAsset = async (assetData) => {
  const response = await axios.post(`${BASE_URL}/api/assets`, assetData, {
    headers: getAuthHeaders(),
    withCredentials: true
  });
  return response.data;
};
const API_URL = '${BASE_URL}/api/assets';

export const getAssets = async () => {
  try {
    const response = await axios.get(API_URL, {
      headers: getAuthHeaders(),
      withCredentials: true
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getMyAssets = async () => {
  try {
    const response = await axios.get(`${API_URL}/my-assets`, {
      headers: getAuthHeaders(),
      withCredentials: true
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update asset by ID
export const updateAsset = async (id, assetData) => {
  const response = await axios.put(`${API_URL}/${id}`, assetData, {
    headers: getAuthHeaders(),
    withCredentials: true
  });
  return response.data;
};

// Delete asset by ID
export const deleteAsset = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeaders(),
    withCredentials: true
  });
  return response.data;
};

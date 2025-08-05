import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { getAssets, addAsset as apiAddAsset } from '../api/assetService';

const AssetContext = createContext();

export const AssetProvider = ({ children }) => {
  const { user } = useAuth();
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

// Fetch assets from the backend
  const fetchAssets = async () => {
    try {
      setLoading(true);
      const data = await getAssets();
      setAssets(data);
    } catch (err) {
      setError('Failed to fetch assets');
      console.error('Error fetching assets:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add a new asset
  const addAsset = async (assetData) => {
    try {
      const newAsset = await apiAddAsset(assetData);
      setAssets(prev => [...prev, newAsset]);
      return newAsset;
    } catch (err) {
      setError('Failed to add asset');
      console.error('Error adding asset:', err);
      throw err;
    }
  };


  // Update an existing asset
  const updateAsset = async (id, updates) => {
    try {
      // TODO: Replace with actual API call
      // const response = await fetch(`/api/assets/${id}`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(updates),
      // });
      // const updatedAsset = await response.json();
      
      // Mock update
      const updatedAssets = assets.map(asset => 
        asset.id === id ? { ...asset, ...updates } : asset
      );
      
      setAssets(updatedAssets);
      return updatedAssets.find(asset => asset.id === id);
    } catch (err) {
      setError('Failed to update asset');
      console.error('Error updating asset:', err);
      throw err;
    }
  };

  // Delete an asset
  const deleteAsset = async (id) => {
    try {
      // TODO: Replace with actual API call
      // await fetch(`/api/assets/${id}`, { method: 'DELETE' });
      
      // Mock delete
      setAssets(assets.filter(asset => asset.id !== id));
    } catch (err) {
      setError('Failed to delete asset');
      console.error('Error deleting asset:', err);
      throw err;
    }
  };

  // Get assets assigned to the current user
  const getUserAssets = () => {
    if (!user) return [];
    return assets.filter(asset =>
      asset.assignedTo === user._id || // assigned by ObjectId
      asset.assignedToName === user.name // assigned by name
    );
  };


  // Get assets by status
  const getAssetsByStatus = (status) => {
    return assets.filter(asset => asset.status === status);
  };

  // Get assets by category
  const getAssetsByCategory = (category) => {
    return assets.filter(asset => asset.category === category);
  };

  // Initial fetch
  useEffect(() => {
    fetchAssets();
  }, [user]);

  return (
    <AssetContext.Provider
      value={{
        assets,
        loading,
        error,
        addAsset,
        updateAsset,
        deleteAsset,
        getUserAssets,
        getAssetsByStatus,
        getAssetsByCategory,
        refreshAssets: fetchAssets,
      }}
    >
      {children}
    </AssetContext.Provider>
  );
};

export const useAssets = () => {
  const context = useContext(AssetContext);
  if (!context) {
    throw new Error('useAssets must be used within an AssetProvider');
  }
  return context;
};

export default AssetContext;

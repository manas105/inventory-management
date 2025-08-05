import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAssets } from '../../context/AssetContext';
import { createRequest } from '../../api/requestService';
import { updateAsset } from '../../api/assetService';

const RaiseServiceRequest = () => {
  const { getUserAssets } = useAssets();
  const navigate = useNavigate();
  
  // Get user's assigned assets for the dropdown
  const userAssets = getUserAssets();
  
  const [formData, setFormData] = useState({
    assetId: '',
    issueType: '',
    description: '',
    priority: 'Medium',
    requestedDate: new Date().toISOString().split('T')[0]
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const issueTypes = [
    'Hardware Malfunction',
    'Software Issue',
    'Physical Damage',
    'Performance Problem',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic validation
    if (!formData.assetId) {
      setError('Please select an asset');
      return;
    }
    if (!formData.issueType) {
      setError('Please select an issue type');
      return;
    }
    if (!formData.description.trim()) {
      setError('Please provide a description of the issue');
      return;
    }

    setIsSubmitting(true);
    try {
      // Find selected asset for asset name/category
      const selectedAsset = userAssets.find(a =>
  (a._id && a._id.toString() === formData.assetId) ||
  (a.id && a.id.toString() === formData.assetId)
);
if (!selectedAsset) throw new Error('Asset not found');

      // Submit service request to backend
      await createRequest({
        requestType: 'Service',
        assetName: selectedAsset.name,
        assetId: selectedAsset._id || selectedAsset.id,
        category: selectedAsset.category,
        issueType: formData.issueType,
        description: formData.description,
        priority: formData.priority,
        requestedDate: formData.requestedDate
      });

      // Update asset status to 'Under Maintenance'
      await updateAsset(selectedAsset._id || selectedAsset.id, { status: 'Under Maintenance' });

      setSuccess('Service request submitted successfully!');
      setFormData({
        assetId: '',
        issueType: '',
        description: '',
        priority: 'Medium',
        requestedDate: new Date().toISOString().split('T')[0]
      });
      setTimeout(() => {
        navigate('/employee/dashboard/request-status');
      }, 1500);
    } catch (err) {
      setError('Failed to submit service request. Please try again.');
      console.error('Error submitting service request:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Raise Service Request</h1>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="assetId" className="block text-sm font-medium text-gray-700 mb-1">
              Select Asset *
            </label>
            <select
              id="assetId"
              name="assetId"
              required
              value={formData.assetId}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              disabled={isSubmitting}
            >
              <option value="">Select an asset</option>
              {userAssets.map(asset => (
                <option key={asset._id || asset.id} value={(asset._id || asset.id)?.toString()}>
                  {asset.name} - {asset.model || 'N/A'}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="issueType" className="block text-sm font-medium text-gray-700 mb-1">
              Issue Type *
            </label>
            <select
              id="issueType"
              name="issueType"
              required
              value={formData.issueType}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              disabled={isSubmitting}
            >
              <option value="">Select issue type</option>
              {issueTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description of the Issue *
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              required
              value={formData.description}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Please describe the issue in detail..."
              disabled={isSubmitting}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-gray-700 mb-1">
                Priority *
              </label>
              <select
                id="priority"
                name="priority"
                required
                value={formData.priority}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                disabled={isSubmitting}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="requestedDate" className="block text-sm font-medium text-gray-700 mb-1">
                Requested Date
              </label>
              <input
                type="date"
                id="requestedDate"
                name="requestedDate"
                value={formData.requestedDate}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                disabled={isSubmitting}
              />
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RaiseServiceRequest;

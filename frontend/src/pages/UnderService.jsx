import React, { useState, useEffect } from 'react';
import { getRequests, updateRequestStatus } from '../api/requestService';
import { useAssets } from '../context/AssetContext';

const UnderService = () => {
  const [serviceRequests, setServiceRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [requestError, setRequestError] = useState('');

  useEffect(() => {
    const fetchRequests = async () => {
      setLoadingRequests(true);
      setRequestError('');
      try {
        const allRequests = await getRequests();
        const serviceReqs = allRequests.filter(r => r.requestType === 'Service');
        setServiceRequests(serviceReqs);
      } catch {
        setRequestError('Failed to fetch service requests');
      } finally {
        setLoadingRequests(false);
      }
    };
    fetchRequests();
  }, []);
  const { assets, updateAsset } = useAssets();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter assets that are under maintenance
  const underServiceAssets = assets.filter(asset => 
    asset.status === 'Under Maintenance' && 
    (asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     asset.assignedTo?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleMarkAsFixed = async (assetId) => {
  try {
    await updateAsset(assetId, { status: 'Available' });
    // Find and update related service requests to 'Completed'
    const relatedRequests = serviceRequests.filter(
      req => (req.assetId === assetId || req.assetId === assetId.toString()) && req.status !== 'Completed'
    );
    for (const req of relatedRequests) {
      await updateRequestStatus(req._id || req.id, 'Completed');
    }
    // Refresh requests after update
    const allRequests = await getRequests();
    const serviceReqs = allRequests.filter(r => r.requestType === 'Service');
    setServiceRequests(serviceReqs);
  } catch (error) {
    console.error('Error updating asset and request status:', error);
  }
};

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Assets Under Service</h1>
        <input
          type="text"
          placeholder="Search assets..."
          className="px-3 py-1 border rounded w-64"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Asset
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Assigned To
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Issue
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date Reported
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {underServiceAssets.length > 0 ? (
              underServiceAssets.map((asset) => (
                <tr key={asset._id || asset.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{asset.name}</div>
                    <div className="text-sm text-gray-500">{asset.category}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{asset.assignedTo?.name || asset.assignedToName || asset.assignedTo || 'Unassigned'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{asset.issue || 'Not specified'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {asset.dateReported || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleMarkAsFixed(asset.id)}
                      className="text-green-600 hover:text-green-900"
                    >
                      Mark as Fixed
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                  {searchTerm 
                    ? 'No matching assets found.' 
                    : 'No assets are currently under service.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-10">
        <h2 className="text-lg font-bold mb-2">Service Requests</h2>
        {loadingRequests ? (
          <div>Loading service requests...</div>
        ) : requestError ? (
          <div className="text-red-500">{requestError}</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Issue Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Requested Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {serviceRequests.filter(req => req.status !== 'Completed' && req.status !== 'Closed').length > 0 ? (
  serviceRequests.filter(req => req.status !== 'Completed' && req.status !== 'Closed').map(req => (
    <tr key={req._id || req.id}>
                    <td className="px-6 py-4 whitespace-nowrap">{req.assetName}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{req.category}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{req.issueType}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{req.priority}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{req.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{req.requestedDate ? new Date(req.requestedDate).toLocaleDateString() : 'N/A'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{req.status || 'Pending'}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                    No service requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UnderService;

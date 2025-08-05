import React, { useState, useEffect } from 'react';
import { getAssets } from '../api/assetService';

const AssignedAssets = () => {
  const [assignedAssets, setAssignedAssets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAssigned = async () => {
      setIsLoading(true);
      setError('');
      try {
        const assets = await getAssets();
        // Filter for assigned assets
        const assigned = assets.filter(
          asset => asset.status === 'Assigned' &&
            (asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
             (asset.assignedToName?.toLowerCase() || '').includes(searchTerm.toLowerCase()))
        );
        setAssignedAssets(assigned);
      } catch (err) {
        setError('Failed to load assigned assets');
      } finally {
        setIsLoading(false);
      }
    };
    fetchAssigned();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  const getStatusBadge = (status) => (
    <span className={`px-2 py-1 text-xs rounded-full ${
      status === 'Assigned' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
    }`}>
      {status}
    </span>
  );

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Assigned Assets</h1>
        <input
          type="text"
          placeholder="Search assigned assets..."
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
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {assignedAssets.length > 0 ? (
              assignedAssets.map((asset) => (
                <tr key={asset._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{asset.name}</div>
                    <div className="text-sm text-gray-500">{asset.model || 'N/A'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{asset.assignedToName || 'Unassigned'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{asset.category}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(asset.status)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                  {searchTerm 
                    ? 'No matching assigned assets found.' 
                    : 'No assets are currently assigned.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssignedAssets;

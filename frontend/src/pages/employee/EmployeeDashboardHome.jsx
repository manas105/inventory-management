import React, { useEffect, useState } from 'react';
import { getMyAssets } from '../../api/assetService';
import { getMyRequests } from '../../api/requestService';
import { useAuth } from '../../context/AuthContext';

const EmployeeDashboardHome = () => {
  const { user } = useAuth();
  const [assets, setAssets] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [assetsData, requestsData] = await Promise.all([
          getMyAssets(),
          getMyRequests(),
        ]);
        setAssets(assetsData);
        setRequests(requestsData);
      } catch (err) {
        // handle error
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-8">Loading...</div>;

  const pendingRequests = requests.filter(r => r.status === 'Pending');
  const completedRequests = requests.filter(r => r.status === 'Completed');

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Welcome, {user?.name || 'Employee'}!</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
          <span className="text-3xl font-bold text-blue-600">{assets.length}</span>
          <span className="text-gray-600 mt-2">My Assets</span>
        </div>
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
          <span className="text-3xl font-bold text-yellow-600">{pendingRequests.length}</span>
          <span className="text-gray-600 mt-2">Pending Requests</span>
        </div>
        <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
          <span className="text-3xl font-bold text-green-600">{completedRequests.length}</span>
          <span className="text-gray-600 mt-2">Completed Requests</span>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Requests</h3>
        {requests.length === 0 ? (
          <div className="text-gray-500">No requests found.</div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {requests.slice(0, 5).map(req => (
              <li key={req._id} className="py-2 flex flex-col md:flex-row md:items-center justify-between">
                <div>
                  <span className="font-medium">{req.requestType}</span> for <span className="text-blue-700">{req.assetName || req.assetId}</span>
                  <span className="ml-2 text-sm text-gray-500">({req.status})</span>
                </div>
                <div className="text-sm text-gray-400">{new Date(req.date || req.createdAt).toLocaleDateString()}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboardHome;

import React, { useEffect, useState } from 'react';
import { getMyAssets } from '../../api/assetService';
import { getMyRequests } from '../../api/requestService';
import { useAuth } from '../../context/AuthContext';
import { FaUser, FaClipboardCheck, FaWrench } from 'react-icons/fa';

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [assets, setAssets] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const [assetsData, requestsData] = await Promise.all([
          getMyAssets(),
          getMyRequests(),
        ]);
        setAssets(assetsData);
        // Generate activities from requests and assets
        const acts = [];
        assetsData.forEach(asset => {
          acts.push({
            type: 'asset',
            message: `Asset created: ${asset.name}`,
            time: asset.createdAt || 'Recently',
            icon: <FaUser className="text-blue-500" />,
          });
          if (asset.status === 'In Repair' || asset.status === 'Under Maintenance') {
            acts.push({
              type: 'repair',
              message: `Marked ${asset.name} in repair`,
              time: asset.updatedAt || 'Recently',
              icon: <FaWrench className="text-red-500" />,
            });
          }
        });
        requestsData.forEach(req => {
          if (req.status === 'Assigned') {
            acts.push({
              type: 'assign',
              message: `Assigned ${req.assetName} to ${req.assignedToName || ''}`,
              time: req.updatedAt || 'Recently',
              icon: <FaClipboardCheck className="text-purple-500" />,
            });
          }
        });
        // Sort by time (descending)
        acts.sort((a, b) => new Date(b.time) - new Date(a.time));
        setActivities(acts.slice(0, 5));
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Pie chart data
  const summary = {
    Assigned: assets.filter(a => a.status === 'Assigned').length,
    'In Repair': assets.filter(a => a.status === 'In Repair' || a.status === 'Under Maintenance').length,
    'In Stock': assets.filter(a => a.status === 'Active' || a.status === 'Available').length,
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="mb-6 flex flex-col md:flex-row md:justify-between md:items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-700">Employee Dashboard</h2>
          <div className="text-gray-500">Hi, welcome to Asset Sphere dashboard</div>
        </div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
            <FaUser className="h-6 w-6 text-indigo-600" />
          </div>
          <span className="ml-2 text-sm font-medium text-gray-700">{user?.name || 'Employee'}</span>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="bg-white rounded-xl shadow p-6 mb-8 flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2">Welcome to Asset Sphere</h3>
          <p className="text-gray-500 mb-2">Your activity will be updated here. Click on the name section to set your configuration.</p>
        </div>
        <div className="flex flex-col items-center">
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="User" className="w-24 h-24 rounded-full mb-2" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* My Assets */}
        <div className="bg-white rounded-lg shadow p-6 col-span-2">
          <h4 className="text-lg font-semibold mb-4">My Assets</h4>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Asset</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {assets.length > 0 ? assets.map(asset => (
                <tr key={asset._id || asset.id}>
                  <td className="px-4 py-2 font-semibold">{asset.name}</td>
                  <td className="px-4 py-2">{asset.category || asset.type}</td>
                  <td className="px-4 py-2">{asset.status}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="3" className="px-4 py-2 text-center text-gray-400">No assets assigned.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-lg font-semibold mb-4">Recent Activities</h4>
          <ul className="space-y-4">
            {activities.length > 0 ? activities.map((act, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <span>{act.icon}</span>
                <div>
                  <div className="font-medium text-gray-700">{act.message}</div>
                  <div className="text-xs text-gray-400">{typeof act.time === 'string' ? act.time : act.time?.toLocaleString?.() || ''}</div>
                </div>
              </li>
            )) : (
              <li className="text-gray-400">No recent activities.</li>
            )}
          </ul>
          {/* Assets Summary Pie Chart (simple SVG) */}
          <div className="mt-8">
            <h5 className="font-semibold mb-2">Assets Summary</h5>
            <div className="flex items-center gap-4">
              <svg width="80" height="80" viewBox="0 0 32 32">
                <circle r="16" cx="16" cy="16" fill="#f3f4f6" />
                {/* Assigned: blue, In Repair: orange, In Stock: green */}
                <circle r="16" cx="16" cy="16" fill="transparent" stroke="#3b82f6" strokeWidth="32" strokeDasharray={`${summary.Assigned / Object.values(summary).reduce((a,b)=>a+b,1) * 100} 100`} transform="rotate(-90 16 16)" />
                <circle r="16" cx="16" cy="16" fill="transparent" stroke="#f59e42" strokeWidth="32" strokeDasharray={`${summary['In Repair'] / Object.values(summary).reduce((a,b)=>a+b,1) * 100} 100`} transform="rotate(${(summary.Assigned / Object.values(summary).reduce((a,b)=>a+b,1) * 360) - 90} 16 16)" />
                <circle r="16" cx="16" cy="16" fill="transparent" stroke="#10b981" strokeWidth="32" strokeDasharray={`${summary['In Stock'] / Object.values(summary).reduce((a,b)=>a+b,1) * 100} 100`} transform="rotate(${((summary.Assigned + summary['In Repair']) / Object.values(summary).reduce((a,b)=>a+b,1) * 360) - 90} 16 16)" />
              </svg>
              <div className="flex flex-col gap-1 text-xs">
                <span><span className="inline-block w-3 h-3 rounded-full bg-blue-500 mr-1"></span>Assigned: {summary.Assigned}</span>
                <span><span className="inline-block w-3 h-3 rounded-full bg-orange-400 mr-1"></span>In Repair: {summary['In Repair']}</span>
                <span><span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-1"></span>In Stock: {summary['In Stock']}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;

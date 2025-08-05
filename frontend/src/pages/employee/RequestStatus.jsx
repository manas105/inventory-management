import React, { useState, useEffect } from 'react';
import { getMyRequests } from '../../api/requestService';

const RequestStatus = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRequests = async () => {
      setIsLoading(true);
      setError('');
      try {
        const data = await getMyRequests();
        setRequests(data);
      } catch (err) {
        setError('Failed to load requests');
      } finally {
        setIsLoading(false);
      }
    };
    fetchRequests();
  }, []);

  if (isLoading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.assetName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusBadges = {
    'Pending': 'bg-yellow-100 text-yellow-800',
    'Approved': 'bg-green-100 text-green-800',
    'Rejected': 'bg-red-100 text-red-800',
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">My Requests</h1>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search requests..."
          className="px-3 py-1 border rounded w-full sm:w-64"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="border rounded px-3 py-1"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {filteredRequests.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {filteredRequests.map((request) => (
              <li key={request.id} className="hover:bg-gray-50">
                <div 
                  className="px-4 py-3 flex justify-between items-center cursor-pointer"
                  onClick={() => setExpandedId(expandedId === request.id ? null : request.id)}
                >
                  <div>
                    <div className="font-medium">{request.assetName}</div>
                    <div className="text-sm text-gray-500">{request.type} • {request.date}</div>
                  </div>
                  <div className="flex items-center">
                    <span className={`px-2 py-1 text-xs rounded-full mr-2 ${statusBadges[request.status]}`}>
                      {request.status}
                    </span>
                    <svg 
                      className={`h-5 w-5 text-gray-400 ${expandedId === request.id ? 'transform rotate-180' : ''}`}
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                
                {expandedId === request.id && (
                  <div className="px-4 pb-4 pt-1 bg-gray-50">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-gray-500">Priority:</div>
                      <div>{request.priority}</div>
                      <div className="text-gray-500">Requested On:</div>
                      <div>{request.date}</div>
                      <div className="text-gray-500">Status:</div>
                      <div>{request.status}</div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-8 text-center text-gray-500">
            No requests found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestStatus;

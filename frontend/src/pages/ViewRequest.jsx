import React, { useState, useEffect } from 'react';
import { getRequests, updateRequestStatus } from '../api/requestService';
import { toast } from 'react-toastify';

const ViewRequest = () => {
  const [requests, setRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [action, setAction] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        console.log('Fetching requests...');
        const data = await getRequests();
        console.log('Received requests data:', data);
        setRequests(data);
      } catch (error) {
        console.error('Error fetching requests:', error);
        console.error('Error details:', error.response?.data || error.message);
        toast.error('Failed to load requests');
      } finally {
        setIsLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      await updateRequestStatus(requestId, newStatus, notes);
      setRequests(requests.map(req => 
        req._id === requestId ? { ...req, status: newStatus } : req
      ));
      setNotes('');
      setIsModalOpen(false);
      toast.success(`Request ${newStatus.toLowerCase()} successfully`);
    } catch (error) {
      console.error('Error updating request status:', error);
      toast.error('Failed to update request status');
    }
  };

  const filteredRequests = requests.filter(request => {
    const requesterName = request.requester?.name || 'N/A';
    const matchesSearch = 
      request.assetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      requesterName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || request.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const statusBadges = {
    'Pending': 'bg-yellow-100 text-yellow-800',
    'Approved': 'bg-green-100 text-green-800',
    'Rejected': 'bg-red-100 text-red-800',
    'In Progress': 'bg-blue-100 text-blue-800',
    'Completed': 'bg-purple-100 text-purple-800'
  };

  const priorityBadges = {
    'High': 'bg-red-100 text-red-800',
    'Medium': 'bg-yellow-100 text-yellow-800',
    'Low': 'bg-green-100 text-green-800',
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Asset Requests</h1>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="Search requests..."
            className="px-3 py-1 border rounded w-64"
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
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Asset
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Requester
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Priority
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((request) => (
                <tr key={request._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium">{request.assetName}</div>
                    <div className="text-sm text-gray-500">{request.requestType}</div>
                  </td>
                  <td className="px-6 py-4">
                    {request.requester?.name || 'N/A'}
                  </td>
                  <td className="px-6 py-4">
                    {request.requestType}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${priorityBadges[request.priority] || 'bg-gray-100 text-gray-800'}`}>
                      {request.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${statusBadges[request.status] || 'bg-gray-100 text-gray-800'}`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => {
                        setSelectedRequest(request);
                        setAction('view');
                        setIsModalOpen(true);
                      }}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      View
                    </button>
                    {request.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => {
                            setSelectedRequest(request);
                            setAction('approve');
                            setNotes('');
                            setIsModalOpen(true);
                          }}
                          className="text-green-600 hover:text-green-900"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => {
                            setSelectedRequest(request);
                            setAction('reject');
                            setNotes('');
                            setIsModalOpen(true);
                          }}
                          className="text-red-600 hover:text-red-900"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                  No requests found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold">
                {action === 'view' ? 'Request Details' : 
                 action === 'approve' ? 'Approve Request' : 'Reject Request'}
              </h2>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  setNotes('');
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-3 mb-4">
              <p><span className="font-medium">Asset:</span> {selectedRequest.assetName}</p>
              <p><span className="font-medium">Requester:</span> {selectedRequest.requester?.name || 'N/A'}</p>
              <p><span className="font-medium">Type:</span> {selectedRequest.requestType}</p>
              <p><span className="font-medium">Priority:</span> 
                <span className={`ml-2 px-2 py-1 text-xs rounded-full ${priorityBadges[selectedRequest.priority] || 'bg-gray-100'}`}>
                  {selectedRequest.priority}
                </span>
              </p>
              <p><span className="font-medium">Status:</span> 
                <span className={`ml-2 px-2 py-1 text-xs rounded-full ${statusBadges[selectedRequest.status] || 'bg-gray-100'}`}>
                  {selectedRequest.status}
                </span>
              </p>
              <p><span className="font-medium">Description:</span> {selectedRequest.description}</p>
              
              {selectedRequest.notes && selectedRequest.notes.length > 0 && (
                <div className="mt-2">
                  <p className="font-medium">Notes:</p>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    {selectedRequest.notes.map((note, index) => (
                      <li key={index} className="text-sm text-gray-600">
                        {note.text} 
                        <span className="text-xs text-gray-400 ml-2">
                          {new Date(note.createdAt).toLocaleString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {(action === 'approve' || action === 'reject') && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {action === 'approve' ? 'Approval Notes' : 'Rejection Reason'}
                </label>
                <textarea
                  className="w-full px-3 py-2 border rounded-md"
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={action === 'approve' 
                    ? 'Add any notes about this approval...' 
                    : 'Please provide a reason for rejection...'}
                />
              </div>
            )}

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setNotes('');
                }}
                className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              
              {action === 'approve' && (
                <button
                  onClick={() => handleStatusUpdate(selectedRequest._id, 'Approved')}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                  disabled={!notes.trim()}
                >
                  Confirm Approval
                </button>
              )}
              
              {action === 'reject' && (
                <button
                  onClick={() => handleStatusUpdate(selectedRequest._id, 'Rejected')}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                  disabled={!notes.trim()}
                >
                  Confirm Rejection
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewRequest;

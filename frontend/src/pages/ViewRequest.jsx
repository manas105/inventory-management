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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div 
            className="bg-white rounded-lg w-full max-w-md max-h-[90vh] flex flex-col shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-semibold text-gray-800">
                {action === 'view' ? 'Request Details' : 
                 action === 'approve' ? 'Approve Request' : 'Reject Request'}
              </h2>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  setNotes('');
                }}
                className="text-gray-500 hover:bg-gray-100 p-1 rounded-full"
                aria-label="Close"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Content */}
            <div className="p-6 overflow-y-auto flex-1">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1">Asset</label>
                  <p className="text-gray-800">{selectedRequest.assetName}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1">Requester</label>
                  <p className="text-gray-800">{selectedRequest.requester?.name || 'N/A'}</p>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1">Type</label>
                  <p className="text-gray-800">{selectedRequest.requestType}</p>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-500 mb-1">Priority</label>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      selectedRequest.priority === 'High' ? 'bg-red-100 text-red-800' :
                      selectedRequest.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {selectedRequest.priority}
                    </span>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-500 mb-1">Status</label>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      selectedRequest.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      selectedRequest.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                      selectedRequest.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedRequest.status}
                    </span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-500 mb-1">Description</label>
                  <p className="text-gray-800 bg-gray-50 p-3 rounded-md">{selectedRequest.description}</p>
                </div>
                
                {selectedRequest.notes && selectedRequest.notes.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">Activity Log</h4>
                    <div className="space-y-4 border-l-2 border-gray-200 pl-4">
                      {selectedRequest.notes.map((note, index) => (
                        <div key={index} className="relative pl-4">
                          <div className="absolute w-2 h-2 bg-blue-500 rounded-full -left-1 top-2"></div>
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-gray-800 text-sm">{note.text}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {new Date(note.createdAt).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {(action === 'approve' || action === 'reject') && (
                <div className="mt-4">
                  <label className="block text-sm font-semibold text-gray-500 mb-1">
                    {action === 'approve' ? 'Approval Notes' : 'Rejection Reason'}
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border rounded-md text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={action === 'approve' 
                      ? 'Add any notes about this approval...' 
                      : 'Please provide a reason for rejection...'}
                  />
                </div>
              )}

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex justify-end space-x-3">
                  {action === 'approve' && (
                    <button
                      onClick={() => handleStatusUpdate(selectedRequest._id, 'Approved')}
                      className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      disabled={!notes.trim()}
                    >
                      Approve Request
                    </button>
                  )}
                  
                  {action === 'reject' && (
                    <button
                      onClick={() => handleStatusUpdate(selectedRequest._id, 'Rejected')}
                      className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      disabled={!notes.trim()}
                    >
                      Reject Request
                    </button>
                  )}
                  
                  <button
                    onClick={() => {
                      setIsModalOpen(false);
                      setNotes('');
                    }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewRequest;

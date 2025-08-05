import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAssets, updateAsset, deleteAsset } from '../api/assetService';

const TotalAssets = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editAsset, setEditAsset] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', model: '', category: '', status: '', assignedToName: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAssets = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getAssets();
        setAssets(data);
      } catch (err) {
        setError('Failed to load assets');
      } finally {
        setLoading(false);
      }
    };
    fetchAssets();
  }, []);

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    asset.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openEditModal = (asset) => {
    setEditAsset(asset);
    setEditForm({
      name: asset.name || '',
      model: asset.model || '',
      category: asset.category || '',
      status: asset.status || '',
      assignedToName: asset.assignedToName || ''
    });
    setEditModalOpen(true);
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateAsset(editAsset._id, editForm);
      setAssets(assets.map(a => a._id === editAsset._id ? { ...a, ...editForm } : a));
      setEditModalOpen(false);
    } catch (err) {
      alert('Failed to update asset');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this asset?')) return;
    try {
      await deleteAsset(id);
      setAssets(assets.filter(a => a._id !== id));
    } catch (err) {
      alert('Failed to delete asset');
    }
  };


  const getStatusBadge = (status) => {
    const statusClasses = {
      'Available': 'bg-green-100 text-green-800',
      'Assigned': 'bg-blue-100 text-blue-800',
      'Under Maintenance': 'bg-yellow-100 text-yellow-800',
      'Retired': 'bg-gray-100 text-gray-800',
    };
    return (
      <span className={`px-2 py-1 text-xs rounded-full ${statusClasses[status] || 'bg-gray-100'}`}>
        {status}
      </span>
    );
  };

  if (loading) return <div className="p-4">Loading assets...</div>;
  if (error) return <div className="p-4 text-red-600">Error: {error}</div>;

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Total Assets</h1>
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Search assets..."
            className="px-3 py-1 border rounded"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            onClick={() => navigate('/admin/dashboard/add-asset')}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Add Asset
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Assigned To
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredAssets.map((asset) => (
              <tr key={asset._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{asset.name}</div>
                  <div className="text-sm text-gray-500">{asset.model}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{asset.category}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatusBadge(asset.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {asset.assignedToName || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => openEditModal(asset)}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    Edit
                  </button>
                  <button className="text-red-600 hover:text-red-900" onClick={() => handleDelete(asset._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredAssets.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No assets found. Try a different search term or add a new asset.
          </div>
        )}
      </div>
    {/* Edit Asset Modal */}
    {editModalOpen && (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
        <div className="bg-white rounded-lg p-6 min-w-[320px] max-w-[90vw]">
          <h2 className="text-xl font-bold mb-4">Edit Asset</h2>
          <form onSubmit={handleEditSubmit} className="space-y-3">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input name="name" value={editForm.name} onChange={handleEditChange} className="w-full border px-2 py-1 rounded" required />
            </div>
            <div>
              <label className="block text-sm font-medium">Model</label>
              <input name="model" value={editForm.model} onChange={handleEditChange} className="w-full border px-2 py-1 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium">Category</label>
              <input name="category" value={editForm.category} onChange={handleEditChange} className="w-full border px-2 py-1 rounded" required />
            </div>
            <div>
              <label className="block text-sm font-medium">Status</label>
              <select name="status" value={editForm.status} onChange={handleEditChange} className="w-full border px-2 py-1 rounded">
                <option value="Available">Available</option>
                <option value="Assigned">Assigned</option>
                <option value="Under Maintenance">Under Maintenance</option>
                <option value="Retired">Retired</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium">Assigned To (Name)</label>
              <input name="assignedToName" value={editForm.assignedToName} onChange={handleEditChange} className="w-full border px-2 py-1 rounded" />
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <button type="button" className="px-4 py-2 border rounded text-gray-700" onClick={() => setEditModalOpen(false)}>Cancel</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
            </div>
          </form>
        </div>
      </div>
    )}
  </div>
  );
};

export default TotalAssets;

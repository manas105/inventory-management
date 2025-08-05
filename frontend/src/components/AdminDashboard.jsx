import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="bg-indigo-700 text-white w-64 min-h-screen fixed">
        <div className="p-4">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </div>
        <nav className="mt-8">
          <Link to="/admin/dashboard" className="block py-2.5 px-4 rounded hover:bg-indigo-600">
            Dashboard
          </Link>
          <Link to="/admin/users" className="block py-2.5 px-4 rounded hover:bg-indigo-600">
            Users
          </Link>
          
       
          <button 
            onClick={handleLogout}
            className="w-full text-left py-2.5 px-4 rounded hover:bg-indigo-600"
          >
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-semibold mb-6">Admin Dashboard</h2>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm font-medium">Total Users</h3>
              <p className="text-3xl font-bold">1,234</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm font-medium">Total Products</h3>
              <p className="text-3xl font-bold">567</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-gray-500 text-sm font-medium">Total Orders</h3>
              <p className="text-3xl font-bold">89</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="border-b pb-2">
                <p className="text-sm text-gray-600">New order #1234 received</p>
                <p className="text-xs text-gray-400">2 minutes ago</p>
              </div>
              <div className="border-b pb-2">
                <p className="text-sm text-gray-600">User John Doe registered</p>
                <p className="text-xs text-gray-400">1 hour ago</p>
              </div>
              <div className="border-b pb-2">
                <p className="text-sm text-gray-600">Product "Wireless Earbuds" added</p>
                <p className="text-xs text-gray-400">3 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

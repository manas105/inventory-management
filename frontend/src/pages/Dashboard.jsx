import React from 'react';
import { Sidebar } from '../components/Sidebar';
import { Outlet, useLocation } from 'react-router-dom';
import { FaChartLine, FaBell, FaUser } from 'react-icons/fa';

export const Dashboard = () => {
  const location = useLocation();
  const isDashboardRoot = location.pathname === '/admin/dashboard';

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 transition-all duration-300">
          {/* Header */}
          <header className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                {isDashboardRoot
                  ? 'Dashboard'
                  : location.pathname.split('/').pop().replace(/^\w/, c => c.toUpperCase())}
              </h1>
              <div className="flex items-center space-x-4">
                <button className="p-2 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100">
                  <FaBell className="h-5 w-5" />
                </button>
                <div className="h-8 w-px bg-gray-200"></div>
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
                    <FaUser className="h-4 w-4 text-indigo-600" />
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-700">Admin</span>
                </div>
              </div>
            </div>
          </header>

          {/* Main Section */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {isDashboardRoot ? (
              <>
                {/* Welcome Section */}
                <section className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl p-8 text-white mb-8">
                  <div className="max-w-3xl">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">Welcome to ASSET MANAGEMENT~</h2>
                    <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                      Organize, Track And Empower..!<br />
                      <span className="text-yellow-300">Asset Management Reimagined</span> For Your Workforce
                    </h1>
                    <p className="text-lg opacity-90 mb-8">
                      Streamline your asset management process with our comprehensive solution. 
                      Track, manage, and optimize your assets in one place.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-50 transition-colors">
                        Get Started
                      </button>
                      <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors">
                        Learn More
                      </button>
                    </div>
                  </div>
                </section>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {/* Stat Card */}
                  <div className="bg-white rounded-xl shadow p-6 col-span-3">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-sm font-medium text-gray-500">Total Assets</p>
                        <p className="text-3xl font-bold text-gray-900">1,248</p>
                        <p className="text-sm text-green-600 font-medium mt-1">+12% from last month</p>
                      </div>
                      <div className="p-3 rounded-lg bg-blue-50">
                        <FaChartLine className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-6 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">Email Us</h4>
                        <p className="text-indigo-600">support@assetmanagement.com</p>
                      </div>
                      <div className="p-6 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">Call Us</h4>
                        <p className="text-indigo-600">+1 (555) 123-4567</p>
                      </div>
                      <div className="p-6 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">Office</h4>
                        <p className="text-gray-600">123 Asset ,Guwahati</p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <Outlet />
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

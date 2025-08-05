// components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Footer = () => {
  const { user } = useAuth();
  const userRole = user?.role;

  return (
    <footer className="bg-gray-900 text-gray-300 w-full relative z-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 ml-0 md:ml-64">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Asset Management</h2>
            <p className="text-gray-400 mb-4">
              Role-based asset management platform. Secure, efficient, and user-friendly.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400">Fb</a>
              <a href="#" className="text-gray-400 hover:text-blue-400">Tw</a>
              <a href="#" className="text-gray-400 hover:text-blue-400">In</a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              {user ? (
                <li>
                  <Link
                    to={`/${userRole}/dashboard`}
                    className="hover:text-white"
                  >
                    {userRole.charAt(0).toUpperCase() + userRole.slice(1)} Dashboard
                  </Link>
                </li>
              ) : (
                <li><span className="text-gray-500">Login to access dashboard</span></li>
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Get in Touch</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:sealmanash7@gmail.com" className="hover:text-white">Email Support</a></li>
              <li><a href="tel:+917429825208" className="hover:text-white">Call Support</a></li>
              <li><a href="https://wa.me/7429825208" target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-sm flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400">© {new Date().getFullYear()} Asset Management System. All rights reserved.</p>
          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <span className="text-gray-400">Powered by</span>
            <span className="text-blue-400">React</span>
            <span className="text-gray-500">•</span>
            <span className="text-purple-400">Vite</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

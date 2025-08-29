import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { 
  FaHome, 
  FaBox, 
  FaSignOutAlt as FaSignOut, 
  FaClipboardList,
  FaPlusCircle,
  FaTools,
  FaWrench,
  FaClipboardCheck,
  FaUsers
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

export const Sidebar = () => {
    const navigate = useNavigate();

    const { user, logout } = useAuth();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [menuLinks, setMenuLinks] = useState([]);
    
    const handleLogout = useCallback(async (e) => {
        e.preventDefault();
        setIsLoggingOut(true);
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error('Logout failed:', error);
            navigate('/');
        } finally {
            setIsLoggingOut(false);
        }
    }, [logout, navigate]);

    const menuItems = useMemo(() => {
      const adminMenuItems = [
        { 
          name: "Dashboard", 
          path: "/admin/dashboard", 
          icon: <FaHome className="w-5 h-5" />,
          isParent: true 
        },
        { 
          name: "Total Assets", 
          path: "/admin/dashboard/total-assets", 
          icon: <FaBox className="w-5 h-5" />,
          isParent: false 
        },
        { 
          name: "Assigned Assets", 
          path: "/admin/dashboard/assigned-assets", 
          icon: <FaClipboardList className="w-5 h-5" />,
          isParent: false 
        },
        { 
          name: "View Request", 
          path: "/admin/dashboard/view-request", 
          icon: <FaClipboardCheck className="w-5 h-5" />,
          isParent: false 
        },
        { 
          name: "Add Asset", 
          path: "/admin/dashboard/add-asset", 
          icon: <FaPlusCircle className="w-5 h-5" />,
          isParent: false 
        },
        { 
          name: "Under Service", 
          path: "/admin/dashboard/under-service", 
          icon: <FaTools className="w-5 h-5" />,
          isParent: false 
        },
        { 
          name: "Users", 
          path: "/admin/dashboard/users", 
          icon: <FaUsers className="w-5 h-5" />,
          isParent: false 
        },
        { 
          name: "Log Out", 
          path: "#", 
          icon: <FaSignOut className="w-5 h-5" />, 
          isParent: false,
          onClick: handleLogout
        }
      ];

      const employeeMenuItems = [
        {
          name: "Dashboard",
          path: "/employee/dashboard",
          icon: <FaHome className="w-5 h-5" />,
          isParent: true
        },
        {
          name: "My Assets",
          path: "/employee/dashboard/my-assets",
          icon: <FaBox className="w-5 h-5" />,
          isParent: false
        },
        {
          name: "Raise New Request",
          path: "/employee/dashboard/raise-request",
          icon: <FaPlusCircle className="w-5 h-5" />,
          isParent: false
        },
        {
          name: "Raise Service Request",
          path: "/employee/dashboard/raise-service-request",
          icon: <FaWrench className="w-5 h-5" />,
          isParent: false
        },
        {
          name: "View Request Status",
          path: "/employee/dashboard/request-status",
          icon: <FaClipboardCheck className="w-5 h-5" />,
          isParent: false
        },
        {
          name: "Log Out",
          path: "#",
          icon: <FaSignOut className="w-5 h-5" />,
          isParent: false,
          onClick: handleLogout
        }
      ];

      return user?.role === 'admin' ? adminMenuItems : employeeMenuItems;
    }, [user, handleLogout]);

    useEffect(() => {
      if (user) {
        setMenuLinks(menuItems);
      }
    }, [user, isLoggingOut, menuItems]);

    return (
      <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
        <div className="p-4 text-xl font-bold">
          {user?.role === 'admin' ? 'Admin Panel' : 'Employee Panel'}
        </div>
        <nav className="mt-8">
          {menuLinks.map((item, index) => (
            <div key={index} className="mb-2">
              {item.onClick ? (
                <button
                  onClick={item.onClick}
                  disabled={isLoggingOut}
                  className="flex items-center w-full p-3 text-left text-gray-300 hover:bg-blue-600 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="mr-3">
                    {isLoggingOut && item.name === 'Log Out' ? (
                      <span className="inline-block h-4 w-4 border-2 border-t-transparent border-white rounded-full animate-spin mr-2"></span>
                    ) : (
                      item.icon
                    )}
                  </span>
                  {item.name}
                </button>
              ) : (
                <NavLink
                  to={item.path}
                  end={item.path.endsWith('dashboard')}
                  className={({ isActive }) =>
                    `flex items-center p-3 rounded-md transition-colors ${
                      isActive 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-300 hover:bg-blue-600'
                    }`
                  }
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </NavLink>
              )}
            </div>
          ))}
        </nav>
      </div>
    );
};

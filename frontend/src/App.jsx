import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { AssetProvider } from './context/AssetContext';
import Root from './utils/Root';
import Login from './pages/Login';
import LandingPage from './pages/LandingPage';
import { Dashboard } from './pages/Dashboard';
import Categories from './components/Categories';
import User from './components/User';
import Profile from './pages/Profile';
import Footer from './components/Footer';
// Admin pages
import AddAsset from './pages/AddAsset';
import AssignedAssets from './pages/AssignedAssets';
import TotalAssets from './pages/TotalAssets';
import UnderService from './pages/UnderService';
import ViewRequest from './pages/ViewRequest';

// Employee pages
import MyAssets from './pages/employee/MyAssets';
import RaiseRequest from './pages/employee/RaiseRequest';
import RequestStatus from './pages/employee/RequestStatus';
import RaiseServiceRequest from './pages/employee/RaiseServiceRequest';
import EmployeeDashboardHome from './pages/employee/EmployeeDashboardHome';

// Layout component for public routes (landing page, login, etc.)
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return !isAuthenticated ? children : <Navigate to="/root" replace />;
};

// Layout component for protected routes (dashboard, profile, etc.)
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login, but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: window.location.pathname }} replace />;
  }
  
  if (allowedRoles.length > 0 && (!user || !allowedRoles.includes(user.role))) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <AssetProvider>
        <div className="flex flex-col min-h-screen">
          <Routes>
          {/* Landing Page - Public route */}
          <Route path="/" element={<LandingPage />} />
          
          {/* Login Page - Public route */}
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          
          {/* Root Route - Handles authenticated redirection */}
          <Route 
            path="/root" 
            element={
              <ProtectedRoute>
                <Root />
              </ProtectedRoute>
            } 
          />
            
          {/* Admin Dashboard */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<h1>Dashboard Home</h1>} />
            <Route path="categories" element={<Categories />} />
            <Route path="users" element={<User />} />
            <Route path="profile" element={<Profile />} />
            {/* Add these admin dashboard routes */}
            <Route path="total-assets" element={<TotalAssets />} />
            <Route path="assigned-assets" element={<AssignedAssets />} />
            <Route path="view-request" element={<ViewRequest />} />
            <Route path="add-asset" element={<AddAsset />} />
            <Route path="under-service" element={<UnderService />} />
          </Route>

          {/* Employee Dashboard */}
          <Route 
            path="/employee/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<EmployeeDashboardHome />} />
            <Route path="my-assets" element={<MyAssets />} />
            <Route path="raise-request" element={<RaiseRequest />} />
            <Route path="raise-service-request" element={<RaiseServiceRequest />} />
            <Route path="request-status" element={<RequestStatus />} />
            <Route path="profile" element={<Profile />} />
          </Route>

          {/* Unauthorized Route */}
          <Route
            path="/unauthorized"
            element={
              <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-red-500">Unauthorized Access</h1>
                  <p className="text-xl text-gray-600 mt-2">You don't have permission to view this page</p>
                  <button 
                    onClick={() => window.history.back()}
                    className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            }
          />

          {/* 404 Route - Catch all other routes */}
          <Route path="*" element={
            <div className="flex items-center justify-center min-h-screen">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-gray-800">404</h1>
                <p className="text-xl text-gray-600">Page not found</p>
                <button 
                  onClick={() => window.history.back()}
                  className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                >
                  Go Back
                </button>
              </div>
            </div>
          } />
        </Routes>
        
        {/* Footer is outside Routes but inside Router to access navigation */}
        <Footer />
      </div>
    </AssetProvider>
    </Router>
  );
}

export default App;

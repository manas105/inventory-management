import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';

const ProtectedRoutes = ({ children, requireRole }) => {
    const { user, loading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (loading) return; // Wait until auth check is complete
        
        if (!user) {
            navigate('/login');
            return;
        }

        if (requireRole && !requireRole.includes(user.role)) {
            navigate('/unauthorized');
            return;
        }
    }, [user, loading, navigate, requireRole]);

    // Show loading state while checking auth
    if (loading) {
        return <div>Loading...</div>;
    }

    // Don't render anything if user is not authenticated or doesn't have the required role
    // The useEffect will handle the redirection
    if (!user || (requireRole && !requireRole.includes(user.role))) {
        return null;
    }

    return children;
};

export default ProtectedRoutes;

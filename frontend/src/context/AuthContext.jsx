import { createContext, useContext, useState, useEffect, useCallback } from 'react';

// Create the context
const AuthContext = createContext();

// Provider component to wrap your app
const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for existing session on initial load
    useEffect(() => {
        const checkAuth = () => {
            try {
                const storedUser = localStorage.getItem("pos-user");
                const token = localStorage.getItem("pos-token");
                
                if (storedUser && token) {
                    setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error("Error parsing user data:", error);
                localStorage.removeItem("pos-user");
                localStorage.removeItem("pos-token");
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    // Login function
    const login = useCallback((userData, token) => {
        try {
            localStorage.setItem('pos-token', token);
            localStorage.setItem('pos-user', JSON.stringify(userData));
            setUser(userData);
            return true;
        } catch (error) {
            console.error("Error during login:", error);
            return false;
        }
    }, []);

    // Logout function - now just handles the auth state
    const logout = useCallback(() => {
        try {
            // Clear local storage and state
            localStorage.removeItem('pos-token');
            localStorage.removeItem('pos-user');
            setUser(null);
            return true;
        } catch (error) {
            console.error("Error during logout:", error);
            // Even if there's an error, we should still clear the local storage
            localStorage.removeItem('pos-token');
            localStorage.removeItem('pos-user');
            setUser(null);
            return false;
        }
    }, []);

    const value = {
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

// Custom hook to use the auth context
const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export { AuthContext, AuthProvider, useAuth };
export default AuthProvider;

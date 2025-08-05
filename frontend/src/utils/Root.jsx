import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation, Outlet } from "react-router-dom";

const Root = () => {
    const { user, loading, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!loading && isAuthenticated && user) {
            if (location.pathname === '/root') {
                if (user.role === "admin") {
                    navigate("/admin/dashboard");
                } else if (user.role === "employee") {
                    navigate("/employee/dashboard");
                } else {
                    navigate("/login");
                }
            }
        }
    }, [user, loading, isAuthenticated, navigate, location.pathname]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <div className="flex-1 flex flex-col">
                <Outlet />
            </div>
        </div>
    );
};

export default Root;

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

function ProtectedRoute({ children, allowedRoles = [] }) {

    const { loading, isAuthenticated, user } = useAuth();

    if (loading) {
        return <h1>Loading...</h1>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (
        allowedRoles.length > 0 &&
        !allowedRoles.includes(user?.data?.role)
    ) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;
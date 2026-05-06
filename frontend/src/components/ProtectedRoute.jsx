import {Navigate, Outlet} from "react-router-dom";

const isAuthenticated = () => !!localStorage.getItem("access");

const ProtectedRoute = ({redirectTo = "/login"}) => {
    return isAuthenticated() ? <Outlet /> : <Navigate to={redirectTo} replace />;
}

export default ProtectedRoute;

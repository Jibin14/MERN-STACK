import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoutes = ({ children,requiredRoles}) => {
    const { isAuthenticated,user } = useSelector((state) => state.userState);

    if (!isAuthenticated) {
        return <Navigate to={'/login'} />
    }
    if (requiredRoles && !requiredRoles.includes(user?.role)) {
        return <Navigate to={'/un-authorized'} />
    }
    return (
        <>
            {children}
        </>
    )
}
export default ProtectedRoutes;
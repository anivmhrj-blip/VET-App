import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useToast } from "../../context/toastProvider";
import { useEffect, useState } from "react";
import { isLoggedIn } from "../../apis/auth/userApi";

const UserRoutes = () => {
  const { showToast } = useToast();
  const location = useLocation();
  const [isAllowed, setIsAllowed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      setIsLoading(true);
      const user = isLoggedIn();
      if (user) {
        // Allow access if user is logged in (any role)
        setIsAllowed(true);
      } else {
        showToast("Please log in to access this page", "error");
        setIsAllowed(false);
      }
      setIsLoading(false);
    } catch (err) {
      console.log(err)
      setIsLoading(false);
    }
  }, [showToast]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return isAllowed ? <Outlet /> : <Navigate to="/login" state={{ from: location }} replace />;
}

export default UserRoutes;
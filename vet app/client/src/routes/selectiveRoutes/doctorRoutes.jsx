import { Navigate, Outlet, useLocation } from "react-router-dom"
import { useToast } from "../../context/toastProvider";
import { useEffect, useState } from "react";
import { isLoggedIn } from "../../apis/auth/userApi";

const DoctorRoutes = () => {
  const { showToast } = useToast();
  const location = useLocation();
  const [isAllowed, setIsAllowed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      setIsLoading(true);
      const user = isLoggedIn();
      if (user && user.isDoctor) {
        setIsAllowed(true);
      } else {
        showToast("You must be a doctor to access this page", "error");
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

export default DoctorRoutes; 
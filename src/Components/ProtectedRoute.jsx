import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = () => {
  const { user, loading } = useSelector((store) => store.user);
  if (loading) {
    return <h1 className="text-center m-10 ">spinning....</h1>;
  }
  if (!user || !user._id) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;

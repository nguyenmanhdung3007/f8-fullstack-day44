import { useMeQuery } from "@/services/auth";
import { Navigate } from "react-router";

function PrivateRoute({ children }) {
  const { isError, isLoading } = useMeQuery();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default PrivateRoute;

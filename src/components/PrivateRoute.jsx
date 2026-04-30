import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const username = localStorage.getItem("username");
  const password = localStorage.getItem("password");

  if (!username || !password) {
    return <Navigate to="/intro" />;
  }

  return children;
}

export default PrivateRoute;
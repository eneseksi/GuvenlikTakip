import { Navigate } from "react-router-dom";

function KorumaliRota({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/giris" />;
  }

  return children;
}

export default KorumaliRota;

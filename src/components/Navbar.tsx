import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import RoleGuard from "./RoleGuard";

function Navbar() {
  const navigate = useNavigate();

  const { token, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav>
      <h2>Student Portal</h2>

      <Link to="/">Home</Link>

      {!token && <Link to="/login">Login</Link>}

      {token && (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>

          <RoleGuard roleRequired="admin">
            <Link to="/admin">Admin Panel</Link>
          </RoleGuard>

          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </nav>
  );
}

export default Navbar;

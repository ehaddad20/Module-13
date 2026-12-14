import RoleGuard from "../components/RoleGuard";
import { useAuth } from "../context/AuthContext";

function AdminPanel() {
  const { role } = useAuth();

  return (
    <div>
      <h1>Admin Panel</h1>

      <RoleGuard roleRequired="admin">
        <p>Manage Users</p>

        <p>View Reports</p>
      </RoleGuard>

      {role !== "admin" && <p>Access denied. Admins only.</p>}
    </div>
  );
}

export default AdminPanel;

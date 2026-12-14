import RoleGuard from "../components/RoleGuard";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { name, role } = useAuth();

  return (
    <div>
      <h1>Welcome {name}</h1>

      <p>Role: {role}</p>

      <RoleGuard roleRequired="student">
        <h2>Student Dashboard</h2>

        <p>View Courses</p>

        <p>View Grades</p>
      </RoleGuard>

      <RoleGuard roleRequired="admin">
        <h2>Admin Dashboard</h2>

        <p>Manage Users</p>

        <p>View Reports</p>
      </RoleGuard>
    </div>
  );
}

export default Dashboard;

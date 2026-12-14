import { useAuth } from "../context/AuthContext";

function RoleGuard({
  roleRequired,
  children,
}: {
  roleRequired: string;
  children: React.ReactNode;
}) {
  const { role } = useAuth();

  return role === roleRequired ? <>{children}</> : null;
}

export default RoleGuard;

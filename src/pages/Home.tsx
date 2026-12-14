import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { token } = useAuth();

  return (
    <div>
      <h1>Authentication Demo</h1>

      <p>Welcome to the system.</p>

      {!token && <Link to="/login">Login to continue</Link>}
    </div>
  );
}

export default Home;

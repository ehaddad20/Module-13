import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { token, name, role } = useAuth();
  const [message, setMessage] = useState("Loading...");

  // ask the Flask API for protected data, sending the token
  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        setMessage(data.message);
      } catch {
        setMessage("Could not reach the server.");
      }
    }

    loadProfile();
  }, [token]);

  return (
    <div>
      <h1>Profile</h1>

      <p>Name: {name}</p>

      <p>Role: {role}</p>

      <p>{message}</p>
    </div>
  );
}

export default Profile;

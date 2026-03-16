import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const res = await axios.get(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(res.data.user);
        setError(null);
      } catch (err) {
        console.log("Profile error:", err.response?.status, err.response?.data);

        // Only redirect to login on 401 (invalid/expired token)
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
        } else {
          setError(err.response?.data?.message || "Could not load profile. Is the backend running on port 5000?");
        }
      }
    };

    fetchProfile();
  }, [navigate]);

  return (
    <div>
      <h1>Dashboard 🔥</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {user ? (
        <p>Welcome User ID: {user.id}</p>
      ) : !error ? (
        <p>Loading...</p>
      ) : null}
    </div>
  );
}

export default Dashboard;
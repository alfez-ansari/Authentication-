import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      // ✅ Save token
      localStorage.setItem("token", res.data.token);

      // ❌ REMOVE alert
      // alert("Login Successful ✅");

      // ✅ Direct redirect
      navigate("/dashboard");

    } catch (err) {
      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Server not responding ❌");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
        required
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
        required
      />

      <br /><br />

      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
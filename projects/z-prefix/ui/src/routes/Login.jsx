import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

const API = "http://localhost:3000";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function onSubmit(event) {
    event.preventDefault();

    fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then(async (response) => {
        if (!response.ok) {
          const body = await response.json().catch(() => ({}));
          throw new Error(body.message || "Invalid username or password");
        }
        return response.json();
      })
      .then((profile) => {
        login(profile);
        navigate("/inventory");
      })
      .catch((error) => {
        alert(error.message);
      });
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: "40px auto" }}>
      <h2>Login</h2>
      <label>
        Username
        <input
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />
      </label>
      <label style={{ display: "block", marginTop: 8 }}>
        Password
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </label>
      <button type="submit" style={{ marginTop: 12 }}>
        Sign in
      </button>
      <div style={{ marginTop: 8 }}>
        No account? <Link to="/register">Register</Link>
      </div>
    </form>
  );
}

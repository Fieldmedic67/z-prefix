import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const API = "http://localhost:3000";

export default function Register() {
  const [first_name, setFirst] = useState("");
  const [last_name, setLast] = useState("");
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");
  const navigate = useNavigate();

  function onSubmit(event) {
    event.preventDefault();
    fetch(`${API}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ first_name, last_name, username, password }),
    })
      .then((res) => res.json())
      .then(() => navigate("/login"))
      .catch(() => alert("Registration failed (maybe username taken)."));
  }

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: "40px auto" }}>
      <h2>Register</h2>
      <label>
        First name
        <input
          value={first_name}
          onChange={(event) => setFirst(event.target.value)}
          required
        />
      </label>
      <label style={{ display: "block", marginTop: 8 }}>
        Last name
        <input
          value={last_name}
          onChange={(e) => setLast(e.target.value)}
          required
        />
      </label>
      <label style={{ display: "block", marginTop: 8 }}>
        Username
        <input
          value={username}
          onChange={(event) => setUser(event.target.value)}
          required
        />
      </label>
      <label style={{ display: "block", marginTop: 8 }}>
        Password
        <input
          type="password"
          value={password}
          onChange={(event) => setPass(event.target.value)}
          required
        />
      </label>
      <button type="submit" style={{ marginTop: 12 }}>
        Create account
      </button>
      <div style={{ marginTop: 8 }}>
        Have an account? <Link to="/login">Login</Link>
      </div>
    </form>
  );
}

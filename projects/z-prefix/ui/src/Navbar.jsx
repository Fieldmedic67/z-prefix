import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav
      style={{
        display: "flex",
        gap: 12,
        padding: "8px 12px",
        borderBottom: "1px solid #e5e7eb",
        alignItems: "center",
      }}
    >
      <Link to="/inventory">Inventory</Link>
      {user ? (
        <>
          <Link to="/items/new">Add Item</Link>
          <span style={{ marginLeft: "auto" }}>
            {user.username}
            <button
              onClick={() => {
                logout();
                navigate("/inventory");
              }}
              style={{ marginLeft: 8 }}
            >
              Logout
            </button>
          </span>
        </>
      ) : (
        <span style={{ marginLeft: "auto" }}>
          <Link to="/login">Login</Link>
          <span style={{ margin: "0 6px" }}>|</span>
          <Link to="/register">Register</Link>
        </span>
      )}
    </nav>
  );
}

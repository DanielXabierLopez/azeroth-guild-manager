import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        background: "#111",
      }}
    >
      <h2>Azeroth Guild Manager</h2>

      <div
        style={{
          display: "flex",
          gap: "1rem",
        }}
      >
        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/characters">
          Characters
        </Link>

        <Link to="/guilds">
          Guilds
        </Link>

        <Link to="/raids">
          Raids
        </Link>

        <button
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
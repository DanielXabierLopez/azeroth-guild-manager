import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import "../styles/navbar.css";

const Navbar = () => {
  const { logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-logo">
        Azeroth Guild Manager
      </h2>

      <div className="navbar-links">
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
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
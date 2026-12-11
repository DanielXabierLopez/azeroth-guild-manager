import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import "../styles/navbar.css";

const Navbar = () => {
  const { logout } = useAuth();

  const navigate = useNavigate();

  const token =
    localStorage.getItem("token");

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link
        to="/"
        className="navbar-logo"
      >
        Azeroth Guild Manager
      </Link>

      <div className="navbar-links">
        {token ? (
          <>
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
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
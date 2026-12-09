import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Navbar = () => {
  const { logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav>
      <Link to="/">Home</Link>{" "}
      <Link to="/dashboard">Dashboard</Link>{" "}
      <Link to="/characters">Characters</Link>{" "}
      <Link to="/guilds">Guilds</Link>{" "}
      <Link to="/raids">Raids</Link>{" "}
      <button onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
import { useEffect, useState } from "react";

import { useAuth } from "../hooks/useAuth";

import { getDashboardData } from "../services/dashboard.service";

const Dashboard = () => {
  const { user } = useAuth();

  const [stats, setStats] =
    useState({
      characters: 0,
      guilds: 0,
      raids: 0,
    });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const data =
        await getDashboardData(token);

      setStats(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>
        Gestiona personajes,
        guilds y raids de World
        of Warcraft desde un único
        panel de control.
      </p>

      {user && (
        <>
          <p>
            Usuario:
            {" "}
            {user.username}
          </p>

          <p>
            Email:
            {" "}
            {user.email}
          </p>
        </>
      )}

      <div className="card-grid">
        <div className="card stat-card">
          <h3>⚔️ Characters</h3>

          <p
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              color: "#c89b3c",
              marginTop: "1rem",
            }}
          >
            {stats.characters}
          </p>
        </div>

        <div className="card stat-card">
          <h3>🛡️ Guilds</h3>

          <p
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              color: "#c89b3c",
              marginTop: "1rem",
            }}
          >
            {stats.guilds}
          </p>
        </div>

        <div className="card stat-card">
          <h3>🐉 Raids</h3>

          <p
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              color: "#c89b3c",
              marginTop: "1rem",
            }}
          >
            {stats.raids}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

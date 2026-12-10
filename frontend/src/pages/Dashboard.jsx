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
        <div className="card">
          <h3>Characters</h3>

          <p>
            {stats.characters}
          </p>
        </div>

        <div className="card">
          <h3>Guilds</h3>

          <p>{stats.guilds}</p>
        </div>

        <div className="card">
          <h3>Raids</h3>

          <p>{stats.raids}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

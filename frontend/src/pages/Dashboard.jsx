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
      upcomingRaids: [],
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
            Usuario:{" "}
            {user.username}
          </p>

          <p>
            Email:{" "}
            {user.email}
          </p>
        </>
      )}

      <div className="card-grid">
        <div className="card stat-card">
          <h3>⚔️ Characters</h3>

          <p className="stat-number">
            {stats.characters}
          </p>
        </div>

        <div className="card stat-card">
          <h3>🛡️ Guilds</h3>

          <p className="stat-number">
            {stats.guilds}
          </p>
        </div>

        <div className="card stat-card">
          <h3>🐉 Raids</h3>

          <p className="stat-number">
            {stats.raids}
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: "2rem",
        }}
      >
        <h2>
          Próximas Raids
        </h2>

        <div className="card-grid">
          {stats.upcomingRaids?.map(
            (raid) => (
              <div
                key={raid._id}
                className="card"
              >
                <h3>
                  {raid.title}
                </h3>

                <p>
                  {raid.raidName}
                </p>

                <p>
                  {new Date(
                    raid.date
                  ).toLocaleString()}
                </p>

                {raid.guild && (
                  <p>
                    Guild:{" "}
                    {raid.guild.name}
                  </p>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
const Home = () => {
  return (
    <div className="page">
      <h1>Azeroth Guild Manager</h1>

      <p>
        Gestiona personajes, guilds y raids
        de World of Warcraft desde una única
        aplicación.
      </p>

      <br />

      <div className="card-grid">
        <div className="card">
          <h3>⚔️ Characters</h3>

          <p>
            Gestiona tus personajes y sus
            especializaciones.
          </p>
        </div>

        <div className="card">
          <h3>🛡️ Guilds</h3>

          <p>
            Organiza guilds y administra sus
            miembros.
          </p>
        </div>

        <div className="card">
          <h3>🐉 Raids</h3>

          <p>
            Programa raids y coordina la
            asistencia.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
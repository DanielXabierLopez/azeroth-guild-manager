import { useEffect, useState } from "react";

import { getGuilds } from "../services/guild.service";

const Guilds = () => {
  const [guilds, setGuilds] = useState([]);

  useEffect(() => {
    loadGuilds();
  }, []);

  const loadGuilds = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await getGuilds(token);

      setGuilds(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Guilds</h1>

      {guilds.map((guild) => (
        <div key={guild._id}>
          <h3>{guild.name}</h3>

          <p>Servidor: {guild.server}</p>

          <p>Facción: {guild.faction}</p>

          <p>{guild.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Guilds;
import { useEffect, useState } from "react";

import {
  getGuilds,
  createGuild,
  deleteGuild,
} from "../services/guild.service";

const Guilds = () => {
  const [guilds, setGuilds] =
    useState([]);

  const [formData, setFormData] =
    useState({
      name: "",
      server: "",
      faction: "Horde",
      description: "",
    });

  useEffect(() => {
    loadGuilds();
  }, []);

  const loadGuilds = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const response =
        await getGuilds(token);

      setGuilds(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      await createGuild(
        token,
        formData
      );

      setFormData({
        name: "",
        server: "",
        faction: "Horde",
        description: "",
      });

      loadGuilds();
    } catch (error) {
      console.error(error);
    }
  };
  const handleDelete = async (
  guildId
) => {
  try {
    const token =
      localStorage.getItem("token");

    await deleteGuild(
      token,
      guildId
    );

    loadGuilds();
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div>
      <h1>Guilds</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Nombre"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          name="server"
          placeholder="Servidor"
          value={formData.server}
          onChange={handleChange}
        />

        <select
          name="faction"
          value={formData.faction}
          onChange={handleChange}
        >
          <option value="Horde">
            Horde
          </option>

          <option value="Alliance">
            Alliance
          </option>
        </select>

        <input
          name="description"
          placeholder="Descripción"
          value={
            formData.description
          }
          onChange={handleChange}
        />

        <button type="submit">
          Crear Guild
        </button>
      </form>

      <hr />

      <div className="card-grid">
  {guilds.map((guild) => (
    <div
      key={guild._id}
      className="card"
    >
      <h3>{guild.name}</h3>

      <p>
        Servidor: {guild.server}
      </p>

      <p>
        Facción: {guild.faction}
      </p>

      <p>
        {guild.description}
      </p>

      <button
        onClick={() =>
          handleDelete(guild._id)
        }
      >
        Eliminar
      </button>
    </div>
  ))}
</div>
    </div>
  );
};

export default Guilds;
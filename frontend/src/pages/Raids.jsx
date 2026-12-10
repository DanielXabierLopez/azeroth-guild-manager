import { useEffect, useState } from "react";

import {
  getRaids,
  createRaid,
  deleteRaid,
} from "../services/raid.service";

import { getGuilds } from "../services/guild.service";

const Raids = () => {
  const [raids, setRaids] = useState([]);
  const [guilds, setGuilds] = useState([]);

  const [formData, setFormData] =
    useState({
      title: "",
      raidName: "",
      date: "",
      description: "",
      maxPlayers: 20,
      guild: "",
    });

  useEffect(() => {
    loadRaids();
    loadGuilds();
  }, []);

  const loadRaids = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const response =
        await getRaids(token);

      setRaids(response.data);
    } catch (error) {
      console.error(error);
    }
  };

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
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      await createRaid(
        token,
        formData
      );

      await loadRaids();

      setFormData({
        title: "",
        raidName: "",
        date: "",
        description: "",
        maxPlayers: 20,
        guild: "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Raids</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Título"
          value={formData.title}
          onChange={handleChange}
        />

        <input
          name="raidName"
          placeholder="Nombre de la raid"
          value={formData.raidName}
          onChange={handleChange}
        />

        <input
          type="datetime-local"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <input
          name="description"
          placeholder="Descripción"
          value={formData.description}
          onChange={handleChange}
        />

        <input
          type="number"
          name="maxPlayers"
          value={formData.maxPlayers}
          onChange={handleChange}
        />

        <select
          name="guild"
          value={formData.guild}
          onChange={handleChange}
        >
          <option value="">
            Selecciona una guild
          </option>

          {guilds.map((guild) => (
            <option
              key={guild._id}
              value={guild._id}
            >
              {guild.name}
            </option>
          ))}
        </select>

        <button type="submit">
          Crear Raid
        </button>
      </form>

      <hr />

      <div className="card-grid">
  {raids.map((raid) => (
    <div
      key={raid._id}
      className="card"
    >
      <h3>{raid.title}</h3>

      <p>{raid.raidName}</p>

      <p>
        Máximo jugadores:
        {" "}
        {raid.maxPlayers}
      </p>

      <p>{raid.description}</p>

      {raid.guild && (
        <p>
          Guild:
          {" "}
          {raid.guild.name}
        </p>
      )}

      <button
        onClick={() =>
          handleDelete(raid._id)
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
const handleDelete = async (
  raidId
) => {
  try {
    const token =
      localStorage.getItem("token");

    await deleteRaid(
      token,
      raidId
    );

    loadRaids();
  } catch (error) {
    console.error(error);
  }
};

export default Raids;
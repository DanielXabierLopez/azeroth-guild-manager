import { useEffect, useState } from "react";

import {
  getRaids,
  createRaid,
} from "../services/raid.service";

const Raids = () => {
  const [raids, setRaids] = useState([]);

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

      loadRaids();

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

        <input
          name="guild"
          placeholder="ID Guild"
          value={formData.guild}
          onChange={handleChange}
        />

        <button type="submit">
          Crear Raid
        </button>
      </form>

      <hr />

      {raids.map((raid) => (
        <div key={raid._id}>
          <h3>{raid.title}</h3>

          <p>{raid.raidName}</p>

          <p>
            Máximo jugadores:
            {" "}
            {raid.maxPlayers}
          </p>

          <p>{raid.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Raids;
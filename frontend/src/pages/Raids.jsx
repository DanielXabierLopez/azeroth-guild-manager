import { useEffect, useState } from "react";

import {
  getRaids,
  createRaid,
  deleteRaid,
  updateRaid,
} from "../services/raid.service";

import { getCharacters } from "../services/character.service";

import {
  getRaidSignups,
  joinRaid,
  leaveRaid,
} from "../services/raidSignup.service";

import { getGuilds } from "../services/guild.service";

const Raids = () => {
  const [raids, setRaids] = useState([]);
  const [raidSignups, setRaidSignups] =
    useState([]);

  const [expandedRaid, setExpandedRaid] =
    useState(null);

  const [guilds, setGuilds] = useState([]);

  const [editingId, setEditingId] =
    useState(null);

  const [characters, setCharacters] =
    useState([]);

  const [selectedCharacters, setSelectedCharacters] =
    useState({});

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
    loadRaidSignups();
    loadCharacters();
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

  const loadRaidSignups = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const response =
        await getRaidSignups(token);

      setRaidSignups(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadCharacters = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const response =
        await getCharacters(token);

      setCharacters(response.data);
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

      if (editingId) {
        await updateRaid(
          token,
          editingId,
          formData
        );
      } else {
        await createRaid(
          token,
          formData
        );
      }

      await loadRaids();

      setFormData({
        title: "",
        raidName: "",
        date: "",
        description: "",
        maxPlayers: 20,
        guild: "",
      });

      setEditingId(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (
    raidId
  ) => {
    const confirmed =
      window.confirm(
        "¿Seguro que quieres eliminar esta raid?"
      );

    if (!confirmed) return;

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

  const handleEdit = (raid) => {
    setEditingId(raid._id);

    setFormData({
      title: raid.title || "",
      raidName:
        raid.raidName || "",
      date: raid.date || "",
      description:
        raid.description || "",
      maxPlayers:
        raid.maxPlayers || 20,
      guild:
        raid.guild?._id ||
        raid.guild ||
        "",
    });
  };

  const toggleRaid = (
    raidId
  ) => {
    setExpandedRaid(
      expandedRaid === raidId
        ? null
        : raidId
    );
  };

  const handleJoinRaid = async (
    raidId
  ) => {
    const characterId =
      selectedCharacters[raidId];

    if (!characterId) {
      alert(
        "Selecciona un personaje"
      );
      return;
    }

    try {
      const token =
        localStorage.getItem("token");

      await joinRaid(
        token,
        raidId,
        characterId
      );

      await loadRaidSignups();
    } catch (error) {
      console.error(error);
    }
  };

  const handleLeaveRaid = async (
    raidId
  ) => {
    const characterId =
      selectedCharacters[raidId];

    if (!characterId) {
      alert(
        "Selecciona un personaje"
      );
      return;
    }

    const signup =
      raidSignups.find(
        (signup) =>
          signup.raid?._id === raidId &&
          signup.character?._id ===
            characterId
      );

    if (!signup) {
      alert(
        "Ese personaje no está apuntado"
      );
      return;
    }

    try {
      const token =
        localStorage.getItem("token");

      await leaveRaid(
        token,
        signup._id
      );

      await loadRaidSignups();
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
          {editingId
            ? "Guardar Cambios"
            : "Crear Raid"}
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
              {new Date(
                raid.date
              ).toLocaleString()}
            </p>

            <p className="raid-count">
              {
                raidSignups.filter(
                  (signup) =>
                    signup.raid?._id ===
                    raid._id
                ).length
              }
              {" / "}
              {raid.maxPlayers}
            </p>

            <p>
              {raid.description}
            </p>

            {raid.guild && (
              <div className="guild-actions">
                <p>
                  Guild:{" "}
                  {raid.guild.name}
                </p>

                <select
                  className="guild-select"
                  value={
                    selectedCharacters[
                      raid._id
                    ] || ""
                  }
                  onChange={(e) =>
                    setSelectedCharacters({
                      ...selectedCharacters,
                      [raid._id]:
                        e.target.value,
                    })
                  }
                >
                  <option value="">
                    Selecciona personaje
                  </option>

                  {characters.map(
                    (character) => (
                      <option
                        key={
                          character._id
                        }
                        value={
                          character._id
                        }
                      >
                        {
                          character.name
                        }
                      </option>
                    )
                  )}
                </select>

                <div className="guild-buttons">
                  <button
                    type="button"
                    onClick={() =>
                      handleJoinRaid(
                        raid._id
                      )
                    }
                  >
                    Apuntarse
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleLeaveRaid(
                        raid._id
                      )
                    }
                  >
                    Abandonar
                  </button>
                </div>
              </div>
            )}

            <div
              style={{
                display: "flex",
                gap: "0.5rem",
                marginTop: "1rem",
              }}
            >
              <button
                type="button"
                onClick={() =>
                  toggleRaid(
                    raid._id
                  )
                }
              >
                {expandedRaid ===
                raid._id
                  ? "Ocultar participantes"
                  : "Ver participantes"}
              </button>

              <button
                type="button"
                onClick={() =>
                  handleEdit(raid)
                }
              >
                Editar
              </button>

              <button
                type="button"
                onClick={() =>
                  handleDelete(
                    raid._id
                  )
                }
              >
                Eliminar
              </button>
            </div>

            {expandedRaid ===
              raid._id && (
              <div className="members-box">
                <h4>
                  Participantes
                </h4>

                {raidSignups
                  .filter(
                    (signup) =>
                      signup.raid
                        ?._id ===
                      raid._id
                  )
                  .map((signup) => (
                    <p
                      key={
                        signup._id
                      }
                      className="member-item"
                    >
                      •{" "}
                      {
                        signup.character
                          ?.name
                      }
                      {" - "}
                      {
                        signup.character
                          ?.specialization
                      }{" "}
                      {
                        signup.character
                          ?.class
                      }
                    </p>
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Raids;
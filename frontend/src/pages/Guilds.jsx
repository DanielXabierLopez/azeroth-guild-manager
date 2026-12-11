import { useEffect, useState } from "react";
import { getCharacters } from "../services/character.service";

import {
  getGuilds,
  createGuild,
  deleteGuild,
  updateGuild,
  joinGuild,
  leaveGuild,
} from "../services/guild.service";

const Guilds = () => {
  const [guilds, setGuilds] = useState([]);
  const [characters, setCharacters] = useState([]);

  const [editingId, setEditingId] =
    useState(null);

  const [expandedGuild, setExpandedGuild] =
    useState(null);

  const [selectedCharacters, setSelectedCharacters] =
    useState({});

  const [formData, setFormData] =
    useState({
      name: "",
      server: "",
      faction: "Horde",
      description: "",
      characterId: "",
    });

  useEffect(() => {
    loadGuilds();
    loadCharacters();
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

  const toggleGuild = (guildId) => {
    setExpandedGuild(
      expandedGuild === guildId
        ? null
        : guildId
    );
  };

  const handleEdit = (guild) => {
    setEditingId(guild._id);

    setFormData({
      name: guild.name || "",
      server: guild.server || "",
      faction:
        guild.faction || "Horde",
      description:
        guild.description || "",
      characterId:
        guild.guildMaster?._id ||
        "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      if (editingId) {
        await updateGuild(
          token,
          editingId,
          formData
        );
      } else {
        await createGuild(
          token,
          formData
        );
      }

      setFormData({
        name: "",
        server: "",
        faction: "Horde",
        description: "",
        characterId: "",
      });

      setEditingId(null);

      loadGuilds();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (
    guildId
  ) => {
    const confirmed =
      window.confirm(
        "¿Seguro que quieres eliminar esta guild?"
      );

    if (!confirmed) return;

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

  const handleJoinGuild = async (
    guildId
  ) => {
    if (!selectedCharacter) {
      alert(
        "Selecciona un personaje"
      );
      return;
    }

    try {
      const token =
        localStorage.getItem("token");

      await joinGuild(
        token,
        guildId,
        selectedCharacters[guildId]
      );

      loadGuilds();
    } catch (error) {
      console.error(error);
    }
  };

  const handleLeaveGuild = async (
    guildId
  ) => {
    if (!selectedCharacter) {
      alert(
        "Selecciona un personaje"
      );
      return;
    }

    try {
      const token =
        localStorage.getItem("token");

      await leaveGuild(
        token,
        guildId,
        selectedCharacters[guildId]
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

        <select
          name="characterId"
          value={formData.characterId}
          onChange={handleChange}
        >
          <option value="">
            Selecciona Guild Master
          </option>

          {characters.map(
            (character) => (
              <option
                key={character._id}
                value={
                  character._id
                }
              >
                {character.name}
              </option>
            )
          )}
        </select>

        <button type="submit">
          {editingId
            ? "Guardar Cambios"
            : "Crear Guild"}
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
              Servidor:{" "}
              {guild.server}
            </p>

            <p>
              Facción:{" "}
              {guild.faction}
            </p>

            <p>
              {guild.description}
            </p>

            <hr />

            <div className="guild-master">
              <p>
                <strong>
                  Guild Master:
                </strong>
              </p>

              <p className="guild-master-name">
                ★{" "}
                {
                  guild.guildMaster
                    ?.name
                }
              </p>

              <p>
                {
                  guild.guildMaster
                    ?.specialization
                }{" "}
                {
                  guild.guildMaster
                    ?.class
                }
              </p>
            </div>

            <div className="guild-info">
              <span>
                Miembros
              </span>

              <span className="member-count">
                {guild.members
                  ?.length || 0}
              </span>
            </div>

            <div className="guild-actions">
              <select
                className="guild-select"
                value={
                  selectedCharacters[guild._id] || ""
                }
                onChange={(e) =>
                  setSelectedCharacters({
                    ...selectedCharacters,
                    [guild._id]:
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
                  onClick={() =>
                    handleJoinGuild(
                      guild._id
                    )
                  }
                >
                  Unirse
                </button>

                <button
                  onClick={() =>
                    handleLeaveGuild(
                      guild._id
                    )
                  }
                >
                  Abandonar
                </button>
              </div>
            </div>

            <button
              onClick={() =>
                toggleGuild(
                  guild._id
                )
              }
            >
              {expandedGuild ===
                guild._id
                ? "Ocultar miembros"
                : "Ver miembros"}
            </button>

            {expandedGuild ===
              guild._id && (
                <div className="members-box">
                  <h4>
                    Miembros
                  </h4>

                  {guild.members?.map(
                    (member) => (
                      <p
                        key={
                          member._id
                        }
                        className="member-item"
                      >
                        • {member.name}
                        {" - "}
                        {
                          member.specialization
                        }{" "}
                        {
                          member.class
                        }
                      </p>
                    )
                  )}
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
                onClick={() =>
                  handleEdit(
                    guild
                  )
                }
              >
                Editar
              </button>

              <button
                onClick={() =>
                  handleDelete(
                    guild._id
                  )
                }
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Guilds;
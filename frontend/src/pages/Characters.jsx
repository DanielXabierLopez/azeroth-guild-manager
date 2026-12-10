import { useEffect, useState } from "react";
import {
  getCharacters,
  createCharacter,
  deleteCharacter,
  updateCharacter,
} from "../services/character.service";

const Characters = () => {
  const [characters, setCharacters] =
    useState([]);
  const [editingId, setEditingId] =
    useState(null);

  const races = [
    "Orc",
    "Troll",
    "Tauren",
    "Undead",
    "Blood Elf",
    "Human",
    "Night Elf",
    "Dwarf",
  ];

  const classSpecs = {
    Warrior: ["Arms", "Fury", "Protection"],
    Paladin: [
      "Holy",
      "Protection",
      "Retribution",
    ],
    Hunter: [
      "Beast Mastery",
      "Marksmanship",
      "Survival",
    ],
    Rogue: [
      "Assassination",
      "Outlaw",
      "Subtlety",
    ],
    Priest: [
      "Discipline",
      "Holy",
      "Shadow",
    ],
    "Death Knight": [
      "Blood",
      "Frost",
      "Unholy",
    ],
    Shaman: [
      "Elemental",
      "Enhancement",
      "Restoration",
    ],
    Mage: [
      "Arcane",
      "Fire",
      "Frost",
    ],
    Warlock: [
      "Affliction",
      "Demonology",
      "Destruction",
    ],
    Monk: [
      "Brewmaster",
      "Mistweaver",
      "Windwalker",
    ],
    Druid: [
      "Balance",
      "Feral",
      "Guardian",
      "Restoration",
    ],
  };
  const classColors = {
    Warrior: "#C79C6E",
    Paladin: "#F58CBA",
    Hunter: "#ABD473",
    Rogue: "#FFF569",
    Priest: "#FFFFFF",
    "Death Knight": "#C41F3B",
    Shaman: "#0070DE",
    Mage: "#69CCF0",
    Warlock: "#9482C9",
    Monk: "#00FF96",
    Druid: "#FF7D0A",
  };

  const [formData, setFormData] =
    useState({
      name: "",
      realm: "",
      race: "",
      class: "",
      specialization: "",
      itemLevel: "",
    });

  useEffect(() => {
    loadCharacters();
  }, []);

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
    const { name, value } = e.target;

    if (name === "class") {
      setFormData({
        ...formData,
        class: value,
        specialization: "",
      });

      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token =
        localStorage.getItem("token");

      if (editingId) {
        await updateCharacter(
          token,
          editingId,
          formData
        );
      } else {
        await createCharacter(
          token,
          formData
        );
      }


      setFormData({
        name: "",
        realm: "",
        race: "",
        class: "",
        specialization: "",
        itemLevel: "",
      });
      setEditingId(null);

      loadCharacters();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (
  characterId
) => {
  const confirmed =
    window.confirm(
      "¿Seguro que quieres eliminar este personaje?"
    );

  if (!confirmed) return;

  try {
    const token =
      localStorage.getItem("token");

    await deleteCharacter(
      token,
      characterId
    );

    loadCharacters();
  } catch (error) {
    console.error(error);
  }
};
  const handleEdit = (
    character
  ) => {
    setEditingId(character._id);

    setFormData({
      name: character.name || "",
      realm: character.realm || "",
      race: character.race || "",
      class: character.class || "",
      specialization:
        character.specialization || "",
      itemLevel:
        character.itemLevel || "",
    });
  };

  return (
    <div>
      <h1>Characters</h1>

      <form onSubmit={handleSubmit}>        <input
        name="name"
        placeholder="Nombre"
        value={formData.name}
        onChange={handleChange}
      />

        <input
          name="realm"
          placeholder="Servidor"
          value={formData.realm}
          onChange={handleChange}
        />

        <select
          name="race"
          value={formData.race}
          onChange={handleChange}
        >
          <option value="">
            Selecciona raza
          </option>

          {races.map((race) => (
            <option
              key={race}
              value={race}
            >
              {race}
            </option>
          ))}
        </select>

        <select
          name="class"
          value={formData.class}
          onChange={handleChange}
        >
          <option value="">
            Selecciona clase
          </option>

          {Object.keys(classSpecs).map(
            (charClass) => (
              <option
                key={charClass}
                value={charClass}
              >
                {charClass}
              </option>
            )
          )}
        </select>

        <select
          name="specialization"
          value={formData.specialization}
          onChange={handleChange}
          disabled={!formData.class}
        >
          <option value="">
            Selecciona especialización
          </option>

          {(classSpecs[
            formData.class
          ] || []).map((spec) => (
            <option
              key={spec}
              value={spec}
            >
              {spec}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="itemLevel"
          placeholder="Item Level"
          value={formData.itemLevel}
          onChange={handleChange}
        />

        <button type="submit">
          {editingId
            ? "Guardar Cambios"
            : "Crear Personaje"}
        </button>
      </form>

      <hr />

      <div className="card-grid">
        {characters.map((character) => (
          <div
            key={character._id}
            className="card"
          >
            <h3
              style={{
                color:
                  classColors[
                  character.class
                  ] || "#c89b3c",
              }}
            >
              {character.name}
            </h3>

            <p>
              {character.race}
            </p>

            <p>
              {character.class} -{" "}
              {
                character.specialization
              }
            </p>

            <p>
              Item Level:
              {" "}
              {character.itemLevel}
            </p>

            <div
              style={{
                display: "flex",
                gap: "0.5rem",
                marginTop: "1rem",
              }}
            >
              <button
                onClick={() =>
                  handleEdit(character)
                }
              >
                Editar
              </button>

              <button
                onClick={() =>
                  handleDelete(
                    character._id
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


export default Characters;
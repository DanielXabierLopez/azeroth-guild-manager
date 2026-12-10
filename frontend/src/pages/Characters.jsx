import { useEffect, useState } from "react";

import {
  getCharacters,
  createCharacter,
  deleteCharacter,
} from "../services/character.service";

const Characters = () => {
  const [characters, setCharacters] =
    useState([]);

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

  const classes = [
    "Warrior",
    "Paladin",
    "Hunter",
    "Rogue",
    "Priest",
    "Death Knight",
    "Shaman",
    "Mage",
    "Warlock",
    "Monk",
    "Druid",
  ];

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

      await createCharacter(
        token,
        formData
      );

      setFormData({
        name: "",
        realm: "",
        race: "",
        class: "",
        specialization: "",
        itemLevel: "",
      });

      loadCharacters();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (
    characterId
  ) => {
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

  return (
    <div>
      <h1>Characters</h1>

      <form onSubmit={handleSubmit}>
        <input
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

          {classes.map((charClass) => (
            <option
              key={charClass}
              value={charClass}
            >
              {charClass}
            </option>
          ))}
        </select>

        <input
          name="specialization"
          placeholder="Especialización"
          value={
            formData.specialization
          }
          onChange={handleChange}
        />

        <input
          type="number"
          name="itemLevel"
          placeholder="Item Level"
          value={formData.itemLevel}
          onChange={handleChange}
        />

        <button type="submit">
          Crear Personaje
        </button>
      </form>

      <hr />

      {characters.map((character) => (
        <div key={character._id}>
          <h3>{character.name}</h3>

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
            Item Level:{" "}
            {character.itemLevel}
          </p>

          <button
            onClick={() =>
              handleDelete(
                character._id
              )
            }
          >
            Eliminar
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
};

export default Characters;
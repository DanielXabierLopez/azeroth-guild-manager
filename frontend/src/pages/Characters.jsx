import { useEffect, useState } from "react";

import {
  getCharacters,
  createCharacter,
} from "../services/character.service";

const Characters = () => {
  const [characters, setCharacters] =
    useState([]);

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

        <input
          name="race"
          placeholder="Raza"
          value={formData.race}
          onChange={handleChange}
        />

        <input
          name="class"
          placeholder="Clase"
          value={formData.class}
          onChange={handleChange}
        />

        <input
          name="specialization"
          placeholder="Especialización"
          value={formData.specialization}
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
            {character.class} -
            {" "}
            {character.specialization}
          </p>

          <p>
            Item Level:
            {" "}
            {character.itemLevel}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Characters;
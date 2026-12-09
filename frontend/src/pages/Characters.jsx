import { useEffect, useState } from "react";

import { getCharacters } from "../services/character.service";

const Characters = () => {
  const [characters, setCharacters] = useState([]);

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

  return (
    <div>
      <h1>Characters</h1>

      {characters.map((character) => (
        <div key={character._id}>
          <h3>{character.name}</h3>

          <p>
            {character.class} -{" "}
            {character.specialization}
          </p>

          <p>
            Item Level:{" "}
            {character.itemLevel}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Characters;
import { useEffect, useState } from "react";

import { getRaids } from "../services/raid.service";

const Raids = () => {
  const [raids, setRaids] = useState([]);

  useEffect(() => {
    loadRaids();
  }, []);

  const loadRaids = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await getRaids(token);

      setRaids(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Raids</h1>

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
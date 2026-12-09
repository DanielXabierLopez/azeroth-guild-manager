import api from "./api";

export const getCharacters = (token) => {
  return api.get("/characters", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
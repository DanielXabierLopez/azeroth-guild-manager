import api from "./api";

export const getGuilds = (token) => {
  return api.get("/guilds", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
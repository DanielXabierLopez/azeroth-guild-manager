import api from "./api";

export const getRaids = (token) => {
  return api.get("/raids", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
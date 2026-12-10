import api from "./api";

export const getRaids = (token) => {
  return api.get("/raids", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const createRaid = (
  token,
  raidData
) => {
  return api.post(
    "/raids",
    raidData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
export const deleteRaid = (
  token,
  raidId
) => {
  return api.delete(
    `/raids/${raidId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
import api from "./api";

export const getRaidSignups = (token) => {
  return api.get("/raid-signups", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const joinRaid = (
  token,
  raidId,
  characterId
) => {
  return api.post(
    "/raid-signups",
    {
      raidId,
      characterId,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const leaveRaid = (
  token,
  signupId
) => {
  return api.delete(
    `/raid-signups/${signupId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
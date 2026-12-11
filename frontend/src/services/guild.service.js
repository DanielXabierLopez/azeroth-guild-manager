import api from "./api";

export const getGuilds = (token) => {
  return api.get("/guilds", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const createGuild = (
  token,
  guildData
) => {
  return api.post(
    "/guilds",
    guildData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
export const deleteGuild = (
  token,
  guildId
) => {
  return api.delete(
    `/guilds/${guildId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
export const updateGuild = (
  token,
  guildId,
  guildData
) => {
  return api.put(
    `/guilds/${guildId}`,
    guildData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
export const joinGuild = (
  token,
  guildId,
  characterId
) => {
  return api.post(
    `/guilds/${guildId}/join`,
    { characterId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const leaveGuild = (
  token,
  guildId,
  characterId
) => {
  return api.post(
    `/guilds/${guildId}/leave`,
    { characterId },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};
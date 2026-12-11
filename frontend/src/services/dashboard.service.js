import { getCharacters } from "./character.service";
import { getGuilds } from "./guild.service";
import { getRaids } from "./raid.service";

export const getDashboardData = async (
  token
) => {
  const [characters, guilds, raids] =
    await Promise.all([
      getCharacters(token),
      getGuilds(token),
      getRaids(token),
    ]);

  const upcomingRaids =
    raids.data
      .sort(
        (a, b) =>
          new Date(a.date) -
          new Date(b.date)
      )
      .slice(0, 5);

  return {
    characters:
      characters.data.length,

    guilds:
      guilds.data.length,

    raids:
      raids.data.length,

    upcomingRaids,
  };
};
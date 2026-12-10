const Guild = require("../models/guild.model");
const Character = require(
  "../models/character.model"
);

const createGuild = async (req, res) => {
  try {
    const {
      name,
      server,
      faction,
      description,
      characterId,
    } = req.body;

    const character =
      await Character.findById(
        characterId
      );

    if (!character) {
      return res.status(404).json({
        message:
          "Personaje no encontrado",
      });
    }

    const guild = new Guild({
      name,
      server,
      faction,
      description,
      guildMaster: characterId,
      members: [characterId],
    });

    await guild.save();

    res.status(201).json(guild);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getGuilds = async (req, res) => {
  try {
    const guilds = await Guild.find()
      .populate(
        "guildMaster",
        "name class specialization"
      )
      .populate(
        "members",
        "name class specialization"
      );

    res.status(200).json(guilds);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateGuild = async (req, res) => {
  try {
    const guild =
      await Guild.findById(
        req.params.id
      );

    if (!guild) {
      return res.status(404).json({
        message:
          "Guild no encontrada",
      });
    }

    const updatedGuild =
      await Guild.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json(updatedGuild);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteGuild = async (req, res) => {
  try {
    const guild =
      await Guild.findById(
        req.params.id
      );

    if (!guild) {
      return res.status(404).json({
        message:
          "Guild no encontrada",
      });
    }

    await Guild.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message:
        "Guild eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const joinGuild = async (req, res) => {
  try {
    const { characterId } =
      req.body;

    const guild =
      await Guild.findById(
        req.params.id
      );

    if (!guild) {
      return res.status(404).json({
        message:
          "Guild no encontrada",
      });
    }

    const character =
      await Character.findById(
        characterId
      );

    if (!character) {
      return res.status(404).json({
        message:
          "Personaje no encontrado",
      });
    }

    if (
      guild.members.some(
        (memberId) =>
          memberId.toString() ===
          characterId
      )
    ) {
      return res.status(400).json({
        message:
          "Ese personaje ya pertenece a la guild",
      });
    }

    guild.members.push(
      characterId
    );

    await guild.save();

    res.status(200).json({
      message:
        "Personaje unido a la guild",
      guild,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const leaveGuild = async (
  req,
  res
) => {
  try {
    const { characterId } =
      req.body;

    const guild =
      await Guild.findById(
        req.params.id
      );

    if (!guild) {
      return res.status(404).json({
        message:
          "Guild no encontrada",
      });
    }

    guild.members =
      guild.members.filter(
        (memberId) =>
          memberId.toString() !==
          characterId
      );

    await guild.save();

    res.status(200).json({
      message:
        "Personaje abandonó la guild",
      guild,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createGuild,
  getGuilds,
  updateGuild,
  deleteGuild,
  joinGuild,
  leaveGuild,
};
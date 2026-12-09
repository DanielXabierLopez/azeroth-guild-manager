const Guild = require("../models/guild.model");

const createGuild = async (req, res) => {
  try {
    const {
      name,
      server,
      faction,
      description,
    } = req.body;

    const guild = new Guild({
      name,
      server,
      faction,
      description,
      guildMaster: req.user.id,
      members: [req.user.id],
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
      .populate("guildMaster", "username")
      .populate("members", "username");

    res.status(200).json(guilds);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const updateGuild = async (req, res) => {
  try {
    const guild = await Guild.findById(req.params.id);

    if (!guild) {
      return res.status(404).json({
        message: "Guild no encontrada",
      });
    }

    if (guild.guildMaster.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Solo el Guild Master puede editar la guild",
      });
    }

    const updatedGuild = await Guild.findByIdAndUpdate(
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
    const guild = await Guild.findById(req.params.id);

    if (!guild) {
      return res.status(404).json({
        message: "Guild no encontrada",
      });
    }

    if (guild.guildMaster.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Solo el Guild Master puede eliminar la guild",
      });
    }

    await Guild.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Guild eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const joinGuild = async (req, res) => {
  try {
    const guild = await Guild.findById(req.params.id);

    if (!guild) {
      return res.status(404).json({
        message: "Guild no encontrada",
      });
    }

    if (guild.members.includes(req.user.id)) {
      return res.status(400).json({
        message: "Ya perteneces a la guild",
      });
    }

    guild.members.push(req.user.id);

    await guild.save();

    res.status(200).json({
      message: "Te has unido a la guild",
      guild,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const leaveGuild = async (req, res) => {
  try {
    const guild = await Guild.findById(req.params.id);

    if (!guild) {
      return res.status(404).json({
        message: "Guild no encontrada",
      });
    }

    guild.members = guild.members.filter(
      memberId =>
        memberId.toString() !== req.user.id
    );

    await guild.save();

    res.status(200).json({
      message: "Has abandonado la guild",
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
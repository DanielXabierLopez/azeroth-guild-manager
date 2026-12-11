const RaidSignup = require("../models/raidSignup.model");
const Raid = require("../models/raid.model");
const Character = require("../models/character.model");

const joinRaid = async (req, res) => {
  try {
    const { raidId, characterId } = req.body;

    const raid = await Raid.findById(raidId);

    if (!raid) {
      return res.status(404).json({
        message: "Raid no encontrada",
      });
    }

    const character = await Character.findById(characterId);

    if (!character) {
      return res.status(404).json({
        message: "Personaje no encontrado",
      });
    }

    if (character.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "No puedes usar personajes de otros usuarios",
      });
    }

    const existingSignup = await RaidSignup.findOne({
      raid: raidId,
      character: characterId,
    });

    if (existingSignup) {
      return res.status(400).json({
        message: "Ese personaje ya está apuntado",
      });
    }

    const signup = new RaidSignup({
      raid: raidId,
      character: characterId,
    });

    await signup.save();

    res.status(201).json(signup);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const leaveRaid = async (req, res) => {
  try {
    const signup = await RaidSignup.findById(req.params.id);

    if (!signup) {
      return res.status(404).json({
        message: "Inscripción no encontrada",
      });
    }

    await RaidSignup.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Inscripción eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getRaidSignups = async (req, res) => {
  try {
    const signups = await RaidSignup.find()
      .populate("raid", "title raidName")
      .populate(
        "character",
        "name class specialization"
      );

    res.status(200).json(signups);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  joinRaid,
  leaveRaid,
  getRaidSignups,
};
const Character = require("../models/character.model");

const createCharacter = async (req, res) => {
  try {
    const {
      name,
      realm,
      race,
      class: characterClass,
      specialization,
      itemLevel,
    } = req.body;

    const character = new Character({
      name,
      realm,
      race,
      class: characterClass,
      specialization,
      itemLevel,
      owner: req.user.id,
    });

    await character.save();

    res.status(201).json(character);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getMyCharacters = async (req, res) => {
  try {
    const characters = await Character.find({
      owner: req.user.id,
    });

    res.status(200).json(characters);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateCharacter = async (req, res) => {
  try {
    const character = await Character.findById(req.params.id);

    if (!character) {
      return res.status(404).json({
        message: "Personaje no encontrado",
      });
    }

    if (character.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "No autorizado",
      });
    }

    const updatedCharacter = await Character.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).json(updatedCharacter);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteCharacter = async (req, res) => {
  try {
    const character = await Character.findById(req.params.id);

    if (!character) {
      return res.status(404).json({
        message: "Personaje no encontrado",
      });
    }

    if (character.owner.toString() !== req.user.id) {
      return res.status(403).json({
        message: "No autorizado",
      });
    }

    await Character.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Personaje eliminado correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createCharacter,
  getMyCharacters,
  updateCharacter,
  deleteCharacter,
};
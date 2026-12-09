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

module.exports = {
  createCharacter,
};
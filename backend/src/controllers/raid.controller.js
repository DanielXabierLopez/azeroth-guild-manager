const Raid = require("../models/raid.model");

const createRaid = async (req, res) => {
  try {
    const raid = new Raid(req.body);

    await raid.save();

    res.status(201).json(raid);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getRaids = async (req, res) => {
  try {
    const raids = await Raid.find().populate(
      "guild",
      "name"
    );

    res.status(200).json(raids);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateRaid = async (req, res) => {
  try {
    const raid = await Raid.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).json(raid);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteRaid = async (req, res) => {
  try {
    await Raid.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Raid eliminada correctamente",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createRaid,
  getRaids,
  updateRaid,
  deleteRaid,
};
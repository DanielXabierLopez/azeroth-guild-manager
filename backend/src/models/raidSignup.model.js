const mongoose = require("mongoose");

const raidSignupSchema = new mongoose.Schema(
  {
    raid: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Raid",
      required: true,
    },

    character: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Character",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "RaidSignup",
  raidSignupSchema
);
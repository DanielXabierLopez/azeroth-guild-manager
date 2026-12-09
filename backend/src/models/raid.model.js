const mongoose = require("mongoose");

const raidSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    raidName: {
      type: String,
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    maxPlayers: {
      type: Number,
      default: 20,
    },

    guild: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guild",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Raid", raidSchema);
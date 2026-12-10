const mongoose = require("mongoose");

const guildSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },

    server: {
      type: String,
      required: true,
    },

    faction: {
      type: String,
      enum: ["Alliance", "Horde"],
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    guildMaster: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Character",
      required: true,
    },

    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Character",
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Guild",
  guildSchema
);
const mongoose = require("mongoose");

const characterSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    realm: {
      type: String,
      required: true,
    },

    race: {
      type: String,
      required: true,
    },

    class: {
      type: String,
      required: true,
    },

    specialization: {
      type: String,
      required: true,
    },

    itemLevel: {
      type: Number,
      default: 0,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Character",
  characterSchema
);
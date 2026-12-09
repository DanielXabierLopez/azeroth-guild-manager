const express = require("express");

const {
  createGuild,
  getGuilds,
  updateGuild,
  deleteGuild,
} = require("../controllers/guild.controller");

const verifyToken = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

router.post("/", verifyToken, createGuild);

router.get("/", verifyToken, getGuilds);

router.put("/:id", verifyToken, updateGuild);

router.delete("/:id", verifyToken, deleteGuild);

module.exports = router;
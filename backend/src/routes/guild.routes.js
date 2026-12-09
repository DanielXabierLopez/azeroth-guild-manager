const express = require("express");

const {
  createGuild,
  getGuilds,
  updateGuild,
  deleteGuild,
  joinGuild,
  leaveGuild,
} = require("../controllers/guild.controller");

const verifyToken = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

router.post("/", verifyToken, createGuild);

router.get("/", verifyToken, getGuilds);

router.put("/:id", verifyToken, updateGuild);

router.delete("/:id", verifyToken, deleteGuild);

router.post(
  "/:id/join",
  verifyToken,
  joinGuild
);

router.post(
  "/:id/leave",
  verifyToken,
  leaveGuild
);

module.exports = router;
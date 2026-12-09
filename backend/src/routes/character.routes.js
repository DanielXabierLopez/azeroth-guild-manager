const express = require("express");

const {
  createCharacter,
  getMyCharacters,
} = require("../controllers/character.controller");

const verifyToken = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

router.post("/", verifyToken, createCharacter);
router.get("/", verifyToken, getMyCharacters);

module.exports = router;
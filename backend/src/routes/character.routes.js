const express = require("express");

const {
  createCharacter,
  getMyCharacters,
  updateCharacter,
  deleteCharacter,
} = require("../controllers/character.controller");

const verifyToken = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

router.post("/", verifyToken, createCharacter);

router.get("/", verifyToken, getMyCharacters);

router.post("/", verifyToken, createCharacter);

router.get("/", verifyToken, getMyCharacters);

router.put("/:id", verifyToken, updateCharacter);

router.delete("/:id", verifyToken, deleteCharacter);

module.exports = router;
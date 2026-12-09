const express = require("express");

const {
  createCharacter,
} = require("../controllers/character.controller");

const verifyToken = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

router.post("/", verifyToken, createCharacter);

module.exports = router;
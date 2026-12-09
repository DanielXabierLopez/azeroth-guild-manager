const express = require("express");

const {
  createRaid,
  getRaids,
  updateRaid,
  deleteRaid,
} = require("../controllers/raid.controller");

const verifyToken = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

router.post("/", verifyToken, createRaid);

router.get("/", verifyToken, getRaids);

router.put("/:id", verifyToken, updateRaid);

router.delete("/:id", verifyToken, deleteRaid);

module.exports = router;
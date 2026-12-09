const express = require("express");

const {
  joinRaid,
  leaveRaid,
  getRaidSignups,
} = require(
  "../controllers/raidSignup.controller"
);

const verifyToken = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

router.post(
  "/",
  verifyToken,
  joinRaid
);

router.get(
  "/",
  verifyToken,
  getRaidSignups
);

router.delete(
  "/:id",
  verifyToken,
  leaveRaid
);

module.exports = router;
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

/**
 * @swagger
 * /raid-signups:
 *   post:
 *     summary: Inscribir personaje en una raid
 *     tags:
 *       - Raid Signups
 *     responses:
 *       201:
 *         description: Inscripción creada correctamente
 */
router.post(
  "/",
  verifyToken,
  joinRaid
);

/**
 * @swagger
 * /raid-signups:
 *   get:
 *     summary: Obtener inscripciones a raids
 *     tags:
 *       - Raid Signups
 *     responses:
 *       200:
 *         description: Lista de inscripciones
 */
router.get(
  "/",
  verifyToken,
  getRaidSignups
);

/**
 * @swagger
 * /raid-signups/{id}:
 *   delete:
 *     summary: Eliminar inscripción a una raid
 *     tags:
 *       - Raid Signups
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Inscripción eliminada correctamente
 */
router.delete(
  "/:id",
  verifyToken,
  leaveRaid
);

module.exports = router;
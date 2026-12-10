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

/**
 * @swagger
 * /raids:
 *   post:
 *     summary: Crear una raid
 *     tags:
 *       - Raids
 *     responses:
 *       201:
 *         description: Raid creada correctamente
 */
router.post("/", verifyToken, createRaid);

/**
 * @swagger
 * /raids:
 *   get:
 *     summary: Obtener todas las raids
 *     tags:
 *       - Raids
 *     responses:
 *       200:
 *         description: Lista de raids
 */
router.get("/", verifyToken, getRaids);

/**
 * @swagger
 * /raids/{id}:
 *   put:
 *     summary: Actualizar raid
 *     tags:
 *       - Raids
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Raid actualizada
 */
router.put("/:id", verifyToken, updateRaid);

/**
 * @swagger
 * /raids/{id}:
 *   delete:
 *     summary: Eliminar raid
 *     tags:
 *       - Raids
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Raid eliminada
 */
router.delete("/:id", verifyToken, deleteRaid);

module.exports = router;
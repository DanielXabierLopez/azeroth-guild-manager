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

/**
 * @swagger
 * /guilds:
 *   post:
 *     summary: Crear una guild
 *     tags:
 *       - Guilds
 *     responses:
 *       201:
 *         description: Guild creada correctamente
 */
router.post("/", verifyToken, createGuild);

/**
 * @swagger
 * /guilds:
 *   get:
 *     summary: Obtener todas las guilds
 *     tags:
 *       - Guilds
 *     responses:
 *       200:
 *         description: Lista de guilds
 */
router.get("/", verifyToken, getGuilds);

/**
 * @swagger
 * /guilds/{id}:
 *   put:
 *     summary: Actualizar guild
 *     tags:
 *       - Guilds
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Guild actualizada
 */
router.put("/:id", verifyToken, updateGuild);

/**
 * @swagger
 * /guilds/{id}:
 *   delete:
 *     summary: Eliminar guild
 *     tags:
 *       - Guilds
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Guild eliminada
 */
router.delete("/:id", verifyToken, deleteGuild);

/**
 * @swagger
 * /guilds/{id}/join:
 *   post:
 *     summary: Unirse a una guild
 *     tags:
 *       - Guilds
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario unido a la guild
 */
router.post(
  "/:id/join",
  verifyToken,
  joinGuild
);

/**
 * @swagger
 * /guilds/{id}/leave:
 *   post:
 *     summary: Abandonar una guild
 *     tags:
 *       - Guilds
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario abandonó la guild
 */
router.post(
  "/:id/leave",
  verifyToken,
  leaveGuild
);

module.exports = router;
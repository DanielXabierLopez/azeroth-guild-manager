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

/**
 * @swagger
 * /characters:
 *   post:
 *     summary: Crear un personaje
 *     tags:
 *       - Characters
 *     responses:
 *       201:
 *         description: Personaje creado correctamente
 */
router.post("/", verifyToken, createCharacter);

/**
 * @swagger
 * /characters:
 *   get:
 *     summary: Obtener personajes del usuario
 *     tags:
 *       - Characters
 *     responses:
 *       200:
 *         description: Lista de personajes
 */
router.get("/", verifyToken, getMyCharacters);

/**
 * @swagger
 * /characters/{id}:
 *   put:
 *     summary: Actualizar personaje
 *     tags:
 *       - Characters
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Personaje actualizado
 */
router.put("/:id", verifyToken, updateCharacter);

/**
 * @swagger
 * /characters/{id}:
 *   delete:
 *     summary: Eliminar personaje
 *     tags:
 *       - Characters
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Personaje eliminado
 */
router.delete("/:id", verifyToken, deleteCharacter);

module.exports = router;
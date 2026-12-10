const express = require("express");

const {
  register,
  login,
} = require("../controllers/auth.controller");

const router = express.Router();
/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registrar usuario
 *     tags:
 *       - Auth
 *     responses:
 *       201:
 *         description: Usuario creado
 */
router.post("/register", register);
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags:
 *       - Auth
 *     responses:
 *       200:
 *         description: Login correcto
 */
router.post("/login", login);

module.exports = router;

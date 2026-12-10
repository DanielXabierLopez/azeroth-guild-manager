const express = require("express");

const verifyToken = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

/**
 * @swagger
 * /users/profile:
 *   get:
 *     summary: Obtener perfil del usuario autenticado
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: Perfil recuperado correctamente
 */
router.get(
  "/profile",
  verifyToken,
  (req, res) => {
    res.status(200).json({
      message: "Acceso autorizado",
      user: req.user,
    });
  }
);

module.exports = router;
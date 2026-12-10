const swaggerJsdoc = require(
  "swagger-jsdoc"
);

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title:
        "Azeroth Guild Manager API",
      version: "1.0.0",
      description:
        "API para la gestión de personajes, guilds y raids de World of Warcraft",
    },

    servers: [
      {
        url:
          "https://azeroth-guild-manager.onrender.com",
      },
    ],
  },

  apis: [
    "./src/routes/*.js",
  ],
};

const swaggerSpec =
  swaggerJsdoc(options);

module.exports = swaggerSpec;
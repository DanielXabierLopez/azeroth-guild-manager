const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const characterRoutes = require(
  "./routes/character.routes"
);
const guildRoutes = require(
  "./routes/guild.routes"
);
const raidRoutes = require(
  "./routes/raid.routes"
);

const raidSignupRoutes = require(
  "./routes/raidSignup.routes"
);

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/characters", characterRoutes);
app.use("/guilds", guildRoutes);
app.use("/raids", raidRoutes);
app.use(
  "/raid-signups",
  raidSignupRoutes
);


app.get("/", (req, res) => {
  res.send("Azeroth Guild Manager API");
});

module.exports = app;
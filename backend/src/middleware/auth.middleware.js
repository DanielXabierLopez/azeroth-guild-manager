const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "Token requerido",
      });
    }

    const token = authHeader.split(" ")[1];

console.log("TOKEN:");
console.log(token);

console.log("SECRET:");
console.log(process.env.JWT_SECRET);

const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET
);


    req.user = decoded;

    next();
  }  catch (error) {
  console.log(error);

  return res.status(401).json({
    message: error.message,
  });
}
};

module.exports = verifyToken;
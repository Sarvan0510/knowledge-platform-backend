const jwt = require("jsonwebtoken");
const jwtConfig = require("../config/jwt");

module.exports = (req, res, next) => {

 try {

  const header = req.headers.authorization;

  if (!header)
   return res.status(401).json("Unauthorized");

  const token = header.split(" ")[1];

  const decoded = jwt.verify(
   token,
   jwtConfig.secret
  );

  req.userId = decoded.id;

  next();

 } catch (err) {

  res.status(401).json("Invalid token");

 }

};
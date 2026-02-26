const jwt = require("jsonwebtoken");
const jwtConfig = require("../config/jwt");

const generateToken = (id) => {

 return jwt.sign(
   { id },
   jwtConfig.secret,
   {
     expiresIn: jwtConfig.expiresIn
   }
 );

};

module.exports = generateToken;
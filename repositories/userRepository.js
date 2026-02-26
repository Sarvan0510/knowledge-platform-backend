const pool = require("../config/db");


// create user
exports.createUser = async (
  username,
  email,
  password
) => {

 const query = `
 INSERT INTO users
 (username,email,password)
 VALUES (?,?,?)
 `;

 const [result] =
 await pool.execute(
   query,
   [username,email,password]
 );

 return result;

};

// find user by email
exports.findUserByEmail =
async(email)=>{

 const [rows] =
 await pool.execute(
   "SELECT * FROM users WHERE email=?",
   [email]
 );

 return rows[0];

};
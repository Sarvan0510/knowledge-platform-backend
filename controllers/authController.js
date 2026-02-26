const bcrypt=require("bcryptjs");
const userRepository=require("../repositories/userRepository");
const generateToken=require("../utils/generateToken");
const asyncHandler=require("../utils/asyncHandler");


exports.signup=asyncHandler(async(req,res)=>{

 const{username,email,password}=req.body;

 if(!username||!email||!password)
  throw{status:400,message:"All fields are required"};

 const existingUser=
 await userRepository.findUserByEmail(email);

 if(existingUser)
  throw{status:400,message:"Email already registered"};

 const hashedPassword=
 await bcrypt.hash(password,10);

 await userRepository.createUser(
  username,email,hashedPassword
 );

 res.status(201).json({
  message:"User Registered Successfully"
 });

});


exports.login=asyncHandler(async(req,res)=>{

 const{email,password}=req.body;

 if(!email||!password)
  throw{
   status:400,
   message:"Email and password required"
  };

 const user=
 await userRepository.findUserByEmail(email);

 if(!user)
  throw{status:400,message:"User not found"};

 const isMatch=
 await bcrypt.compare(password,user.password);

 if(!isMatch)
  throw{status:401,message:"Invalid credentials"};

 const token=generateToken(user.id);

 res.json({
  message:"Login Successful",
  token,
  user:{
   id:user.id,
   username:user.username,
   email:user.email
  }
 });

});
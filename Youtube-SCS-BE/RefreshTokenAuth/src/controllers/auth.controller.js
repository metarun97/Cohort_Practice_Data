import userModel from "../models/user.model.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import config from "../config/config.js";


/**
 @name register
 @description register a new user accept username,email & password in req.body
 @access public
 */
export const register = async (req, res) => {

 const { username, email, password } = req.body;

 const isUserAlreadyExists = await userModel.findOne({
  $or: [
   { username },
   { email },
  ]
 })

 if (isUserAlreadyExists) {
  return res.status(400).json({
   message: "User already Exists!",
  })
 }

 const hash = crypto.createHash("sha256").update(password).digest("hex");

 try {

  const user = await userModel.create({
   username,
   email,
   password: hash,
  })


  const token = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: "2d" });

  res.status(201).json({
   message: "User registered Successfully!",
   user: {
    id: user._id,
    username: user.username,
    email: user.email,
    token,
   }
  })


 } catch (error) {
  console.error(error);

  res.status(500).json({
   message: "Internal server error in Register a user!",
  })
 }
}

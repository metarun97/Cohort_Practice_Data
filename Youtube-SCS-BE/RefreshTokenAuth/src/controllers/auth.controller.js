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

 const isUserAlreadyRegistered = await userModel.findOne({
  $or: [
   { username },
   { email },
  ]
 })

 if (isUserAlreadyRegistered) {
  return res.status(409).json({
   message: "Username and Email already exists!",
  })
 }

 const hash = crypto.createHash("sha256").update(password).digest("hex");

 try {

  const user = await userModel.create({
   username,
   email,
   password: hash,
  })


  const accessToken = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: "15m" });

  res.status(201).json({
   message: "User registered Successfully!",
   user: {
    id: user._id,
    username: user.username,
    email: user.email,
    accessToken,
   }
  })

 } catch (error) {
  console.error(error);

  res.status(500).json({
   message: "Internal server error in Register a user!",
  })
 }
}


/**
 @name get-me
 @description get the current user which's token is you sharing
 @access private
 */

export const getMe = async (req, res) => {

 const accessToken = req.headers.authorization?.split(" ")[1]

 if (!accessToken) {
  return res.status(404).json({
   message: "Token not found!",
  })
 }

 const decoded = jwt.verify(accessToken, config.JWT_SECRET);
 // console.log(decoded);

 const user = await userModel.findById(decoded.id);


 res.status(200).json({
  message: "User fetched Successfully!",
  user: {
   id: user._id,
   username: user.username,
   email: user.email,
  }
 })


}

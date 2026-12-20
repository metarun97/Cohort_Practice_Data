import userModel from './../models/user.model.js';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import config from '../config/config.js';


/**
 * @name register
 * @description accepts username,email,password in req.body
 * @access public
 */
export const register = async (req, res) => {

 const { username, email, password } = req.body;

 const isUserAlreadyExists = await userModel.findOne({
  $or: [
   { username },
   { email }
  ]
 })

 if (isUserAlreadyExists) {
  return res.status(401).json({
   message: "User already exists!",
  })
 }

 try {
  const hashPassword = crypto.createHash("sha256").update(password).digest("hex");

  const user = await userModel.create({
   username,
   email,
   password: hashPassword,
  })

  const refreshToken = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: "7d" });

  const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

  const accessToken = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: "15m" });


  res.cookie("refreshToken", refreshTokenHash, {
   httpOnly: true,
   secure: true,
   sameSite: "strict",
   maxAage: 7 * 24 * 60 * 60 * 1000,    // 7 days
  })


  res.status(201).json({
   message: "User registered successfully!",
   user: {
    username: user.username,
    email: user.email,
    verified: user.verified,
   },
   accessToken,
  })

 } catch (error) {
  console.error(error);

  res.status(500).json({
   message: "Internal server error in registeration!",
  })
 }
}

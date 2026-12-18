import userModel from "../models/user.model.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import sessionModel from "../models/session.model.js";
import sendEmail from "../services/email.service.js";
import { generateOtp, getOtpHtml } from '../utils/utils.js';
import otpModel from "../models/otp.model.js";


/**
 @name register
 @description register a new user accept username,email & password in req.body
 @access public
 */
export const register = async (req, res) => {

 const { username, email, password } = req.body;

 // Check if user already present in database⬇️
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

 // Make password hash in format⬇️
 const hash = crypto.createHash("sha256").update(password).digest("hex");

 try {
  // Creating a new user for registeration⬇️
  const user = await userModel.create({
   username,
   email,
   password: hash,
  })


  const otp = generateOtp();
  const html = getOtpHtml(otp);

  const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

  await otpModel.create({
   email,
   user: user._id,
   otpHash,
  })

  await sendEmail(email, "OTP Verification", `Your OTP is ${otp}`, html);


  // Final response⬇️
  res.status(201).json({
   message: "User registered Successfully!",
   user: {
    id: user._id,
    username: user.username,
    email: user.email,
    verified: user.verified,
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
 @name login
 @description accept email and password in req.body
 @access public
 */
export const login = async (req, res) => {

 try {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
   return res.status(401).json({
    message: "Invalid Email or Password!",
   })
  }

  if (!user.verified) {
   return res.status(401).json({
    message: "Email not verified!",
   })
  }

  const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");

  const isPasswordValid = hashedPassword === user.password;

  if (!isPasswordValid) {
   return res.status(401).json({
    message: "Invalid Email or Password!",
   })
  };


  const refreshToken = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: "7d" });

  const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

  const session = await sessionModel.create({
   user: user.id,
   refreshTokenHash,
   ip: req.ip,
   userAgent: req.headers["user-agent"],
  })


  const accessToken = jwt.sign({ id: user._id, session: session._id }, config.JWT_SECRET, { expiresIn: "15m" });

  res.cookie("refreshToken", refreshToken, {
   httpOnly: true,
   secure: true,
   sameSite: "strict",
   maxAage: 7 * 24 * 60 * 60 * 1000,    // 7 days
  })

  res.status(200).json({
   message: "Logged in uccessfully!",
   user: {
    username: user.username,
    email: user.email,
   },
   accessToken,
  })
 } catch (error) {
  console.error(error);

  res.status(500).json({
   message: "Internal server error in Login!",
  })
 }
};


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


/**
 @name refresh-token
 @description refresh after reload and give user a new accessToken
 @access private
 */
export const refreshToken = async (req, res) => {

 // Check to find refreshToken in cookies⬇️
 const refreshToken = req.cookies?.refreshToken;

 if (!refreshToken) {
  return res.status(401).json({
   message: "Refresh token not found!",
  })
 }

 // Verify user with refreshToken⬇️
 const decoded = jwt.verify(refreshToken, config.JWT_SECRET);

 // Make refreshToken hash in format⬇️
 const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

 // Find session in database by refreshTokenHash and revoked:false value⬇️
 const session = await sessionModel.findOne({
  refreshTokenHash,
  revoked: false,
 })

 if (!session) {
  return res.status(401).json({
   message: "Invalid Refresh Token!",
  })
 }

 // Create accessToken based on decoded verified user⬇️
 const accessToken = jwt.sign({ id: decoded.id }, config.JWT_SECRET, { expiresIn: "15m" })

 // Create newRefreshToken here⬇️
 const newRefreshToken = jwt.sign({ id: decoded.id }, config.JWT_SECRET, { expiresIn: "7d" })

 // Create newRefreshToken as hash format here and save new value of refreshTokenHash if it is found⬇️
 const newRefreshTokenHash = crypto.createHash("sha256").update(newRefreshToken).digest("hex");

 // Now update refreshTokenHash value by newRefreshTokenHash and save the session⬇️
 session.refreshTokenHash = newRefreshTokenHash;
 await session.save();

 // Save new refreshToken value in cookie⬇️
 res.cookie("refreshToken", newRefreshToken, {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000  // 7 days
 })

 // final response⬇️

 res.status(200).json({
  message: "Access token refreshed Successfully!",
  accessToken,
 })
}


/**
 @name logout
 @description logout a user
 @access private
 */
export const logout = async (req, res) => {

 // Check to find refreshToken in cokkies⬇️
 const refreshToken = req.cookies?.refreshToken;

 if (!refreshToken) {
  return res.status(400).json({
   message: "Refresh token not found!",
  })
 }

 // Make refreshToken in hash format⬇️
 const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

 // Find the sessionbased on refreshTokenHash and revoked:true value⬇️
 const session = await sessionModel.findOne({
  refreshTokenHash,
  revoked: false
 })

 // If session not found then don't be update⬇️
 if (!session) {
  return res.status(400).json({
   message: "Session not found!",
  })
 }

 // If session found then update it's revoked value⬇️
 session.revoked = true;
 await session.save();

 // Clear refreshToken from cookies⬇️
 res.clearCookie('refreshToken');

 // Final response⬇️
 res.status(200).json({
  message: "User logout Successfully!",
 })

}


/**
 @name logoutAll
 @description logout to al devices
 @access private
 */
export const logoutAll = async (req, res) => {

 const refreshToken = req.cookies?.refreshToken;

 if (!refreshToken) {
  return res.status(400).json({
   message: "Refresh token not found!",
  })
 }

 const decoded = jwt.verify(refreshToken, config.JWT_SECRET);

 await sessionModel.updateMany({
  user: decoded.id,
  revoked: false
 }, {
  revoked: true,
 })


 res.clearCookie("refreshToken");

 res.status(200).json({
  message: "User logout from all devices Successfully!",
 })

}


/**
 @name verifyEmail
 @description verify email for access server
 @access private
 */
export const verifyEmail = async (req, res) => {

 const { email, otp } = req.body;

 const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

 const otpDoc = await otpModel.findOne({
  email,
  otpHash,
 })

 if (!otpDoc) {
  return res.status(400).json({
   message: "OTP not found!",
  })
 }

 const user = await userModel.findByIdAndUpdate(otpDoc.user, {
  verified: true,
 })

 await otpModel.deleteMany({
  user: otpDoc.user,
 })

 res.status(200).json({
  message: "User verified Successfully!",
  user: {
   username: user.username,
   email: user.email,
   verified: user.verified,
  }
 })
}

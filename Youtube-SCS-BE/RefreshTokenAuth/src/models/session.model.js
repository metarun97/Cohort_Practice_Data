import mongoose from "mongoose";


/* Schema created */
const sessionSchema = new mongoose.Schema({
 user: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "user",
  required: [true, "User is required"],
 },

 refreshTokenHash: {
  type: String,
  required: [true, "Refresh Token hash is required"],
 },

 ip: {
  type: String,
  required: [true, "IP address is required"],
 },

 userAgent: {
  type: String,
  required: [true, "User agent is required"],
 },

 revoked: {
  type: Boolean,
  default: false,
 },

}, { timestamps: true });


/* Model created */
const sessionModel = mongoose.model("session",sessionSchema);

export default sessionModel;

import mongoose from "mongoose";


/* Schema created */
const userSchema = new mongoose.Schema({
 username: {
  type: String,
  required: [true, "username is required"],
 },

 email: {
  type: String,
  unique: true,
  required: [true, "email is required"],
 },

 password: {
  type: String,
  required: [true, "password is required"],
 },

 verified: {
  type: Boolean,
  default: false,
 }
}, { timestamps: true })


/* Model created */
const userModel = mongoose.model("user", userSchema);

export default userModel;

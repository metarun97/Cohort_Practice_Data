import mongoose from "mongoose";


/* Schema created */
const userSchema = new mongoose.Schema({
 username: {
  type: String,
  required: [true, "Username is required"],
 },

 email: {
  type: String,
  required: [true, "Email is required"],
  unique: true,
 },

 password: {
  type: String,
  required: [true, "Password is required"],
 },

 verified: {
  type: Boolean,
  default: false,
 }
}, { timestamps: true });


/* Model created */
const userModel = mongoose.model("user",userSchema);

export default userModel;

import mongoose from "mongoose";
import config from "../config/config.js";


/* MongoDB connection function */
const connectToDb = async () => {
 try {
  await mongoose.connect(config.MONGO_URI);
  console.log("MongoDB connected successfully!");
 } catch (error) {
  console.log(`MongoDB connection error:${error}`);
 }
}

export default connectToDb;

import mongoose from "mongoose";
import config from "../config/config.js";


/* Database Connection */
const connectToDb = async () => {
 try {
  await mongoose.connect(config.MONGO_URI);
  console.log("MongoDB connection succeed!");
 } catch (error) {
  console.log("Database Error:", error);
 }
}


export default connectToDb;

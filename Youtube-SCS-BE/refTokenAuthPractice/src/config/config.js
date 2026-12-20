import dotenv from "dotenv";


/* Config the dotenv in the server */
dotenv.config();

/* If credentials not found in .env file then thow errors */
if (!process.env.PORT) {
 throw new Error("PORT isn't found in environment variables.")
}

if (!process.env.MONGO_URI) {
 throw new Error("MONGO_URI isn't found in environment variables.")
}
if (!process.env.JWT_SECRET) {
 throw new Error("JWT_SECRET isn't found in environment variables.")
}

/* Credetials for use in the server */
const config = {
 PORT: process.env.PORT,
 MONGO_URI: process.env.MONGO_URI,
 JWT_SECRET: process.env.JWT_SECRET,
}


export default Object.freeze(config);


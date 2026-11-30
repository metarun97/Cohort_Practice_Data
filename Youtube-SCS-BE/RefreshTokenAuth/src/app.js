import express from "express";
import cookieParser from "cookie-parser";
import authRouter from './routes/auth.routes.js';


/* Server created */
const app = express();

/* Middleware to read cookies in browser */
app.use(cookieParser());

/* Middleware to read req.body data */
app.use(express.json());


/* Use prefix for authRouter */
app.use("/api/auth",authRouter);

export default app;

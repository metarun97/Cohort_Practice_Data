import express from "express";
import cookieParser from "cookie-parser";
import authRouter from './routes/auth.routes.js';
import morgan from "morgan";

/* Server created */
const app = express();


/* Morgan to track server activity */
app.use(morgan("dev"));

/* Middleware to read cookies in browser */
app.use(cookieParser());

/* Middleware to read req.body data */
app.use(express.json());


/* Use prefix for authRouter */
app.use("/api/auth",authRouter);

export default app;

import express from 'express';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.route.js';


/* Server created */
const app = express();

/* Logger for track server activities */
app.use(morgan("dev"));

/* Middleware used for read cookies in browser */
app.use(cookieParser());

/* Middleware used for read req.body data */
app.use(express.json());

/* Auth Routes with prefix */
app.use("/api/auth", authRouter);

export default app;

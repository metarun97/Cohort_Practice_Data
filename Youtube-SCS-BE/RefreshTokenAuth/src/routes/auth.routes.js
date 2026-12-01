import express from 'express';
import * as authController from '../controllers/auth.controller.js'

/* Router created */
const authRouter = express.Router();


/**
 @route /api/auth/register
 @name register
 @access public
 */
authRouter.post("/register", authController.register)


/**
 @route /api/auth/get-me
 @name getme
 @access private
 */
authRouter.get("/get-me", authController.getMe);

export default authRouter;







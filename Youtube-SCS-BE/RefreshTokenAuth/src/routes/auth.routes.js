import express from 'express';
import * as authController from '../controllers/auth.controller.js'

/* Router created */
const authRouter = express.Router();


/**
 @route /api/auth/register
 @name register
 @access public
 */
authRouter.post("/register", authController.register);


/**
 @route /api/auth/login
 @name login
 @access public
 */
authRouter.post("/login", authController.login);

/**
 @route /api/auth/get-me
 @name getme
 @access private
 */
authRouter.get("/get-me", authController.getMe);


/**
 @route /api/auth/refresh-token
 @name refreshToken
 @access private
 */
authRouter.get("/refresh-token", authController.refreshToken);

/**
 @route /api/auth/logout
 @name logout
 @access private
 */
authRouter.get("/logout", authController.logout);


/**
 @route /api/auth/logout-all
 @name logoutAll
 @access private
 */
authRouter.get("/logout-all", authController.logoutAll)


/**
 @route /api/auth/verify-email
 @name verifyEmail
 @access private
 */
authRouter.get("/verify-email",authController.verifyEmail);

export default authRouter;







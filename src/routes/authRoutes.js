const express = require("express");
const {  LoginUser, completeForgetPassword, startForgetPassword } = require("../controller/userController");
const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Auth
 */

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             example:
 *               status: true
 *               token: jwt_token_here
 */

/**
 * @swagger
 * /start-forget-password:
 *   patch:
 *     summary: Start forgot password
 *     tags: [Auth]
 *     responses:
 *       200:
 *         description: OTP sent successfully
 */


/**
 * @swagger
 * /complete-forget-password/{email}/{otp_code}:
 *   put:
 *     summary: Complete forgot password
 *     tags: [Auth]
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: otp_code
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Password reset successful
 */
router.put("/complete-forget-password/:email/:otp_code", completeForgetPassword);








router.post("/login", LoginUser);
router.patch("/start-forget-password", startForgetPassword);
router.put("/complete-forget-password/:email/:otp_code", completeForgetPassword);


module.exports = router;
const express = require("express");
const router = express.Router();
const {  createStaff, getAllStaff, getStaffById, deleteStaff } = require("../controller/adminCotroller");
const { authorizeRoles, Authmiddleware } = require("../middleware/auth");

/**
 * @swagger
 * tags:
 *   name: Staff
 */

/**
 * @swagger
 * /create-staff:
 *   post:
 *     summary: Create staff
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullname:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *               password:
 *                 type: string
 *                 example: 123456
 *               role:
 *                 type: string
 *                 example: dentist
 *     responses:
 *       201:
 *         description: Staff created successfully
 */



/**
 * @swagger
 * /getallstaff:
 *   get:
 *     summary: Get all staff
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 */



/**
 * @swagger
 * /getsinglestaff/{user_id}:
 *   get:
 *     summary: Get single staff
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: user_id
 *         required: true
 *         schema:
 *           type: string
 */



/**
 * @swagger
 * /deletestaff/{user_id}:
 *   delete:
 *     summary: Delete staff
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: user_id
 *         required: true
 *         schema:
 *           type: string
 */


// router.post("/create-staff",Authmiddleware,authorizeRoles("admin"), createStaff); // You can create a separate controller function for staff if needed
// router.get("/getallstaff",Authmiddleware,authorizeRoles("admin"), getAllStaff); // You can create a separate controller function for staff if needed
// router.get("/getsinglestaff/:user_id",Authmiddleware,authorizeRoles("admin"), getStaffById);
// router.delete("/deletestaff/:user_id",Authmiddleware,authorizeRoles("admin"), deleteStaff);

router.post(
  "/",
  Authmiddleware,
  authorizeRoles("admin"),
  createStaff // handles admin, dentist, receptionist via role
);

router.get(
  "/",
  Authmiddleware,
  authorizeRoles("admin"),
  getAllStaff
);

router.get(
  "/:user_id",
  Authmiddleware,
  authorizeRoles("admin"),
  getStaffById
);

router.delete(
  "/:user_id",
  Authmiddleware,
  authorizeRoles("admin"),
  deleteStaff
);

module.exports = router;

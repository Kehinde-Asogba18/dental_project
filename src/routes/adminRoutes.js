const express = require("express");
const { createAdmin, getDashboardStats } = require("../controller/adminCotroller");
const { authorizeRoles, Authmiddleware } = require("../middleware/auth");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 */

/**
 * @swagger
 * /create-admin:
 *   post:
 *     summary: Create admin
 *     tags: [Admin]
 */



/**
 * @swagger
 * /dashboard:
 *   get:
 *     summary: Dashboard stats
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 */


router.post("/create-admin", createAdmin);
router.get("/dashboard", Authmiddleware, authorizeRoles("admin"), getDashboardStats);

module.exports = router;

const express = require("express");
const { createAppointment,  updateAppointmentStatus } = require("../controller/recepController");
const {getMyAppointments, getSingleAppointment} = require("../controller/dentistController");
const { authorizeRoles, Authmiddleware } = require("../middleware/auth");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Appointments
 */

/**
 * @swagger
 * /create-appointment:
 *   post:
 *     summary: Create appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               patient_id:
 *                 type: string
 *               dentist_id:
 *                 type: string
 *               appointment_date:
 *                 type: string
 */



/**
 * @swagger
 * /my-appointments:
 *   get:
 *     summary: Dentist appointments
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 */

/**
 * @swagger
 * /get-single-appointment/{appointment_id}:
 *   get:
 *     summary: Get appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: appointment_id
 *         required: true
 *         schema:
 *           type: string
 */



/**
 * @swagger
 * /update-appointment-status/{appointment_id}:
 *   put:
 *     summary: Update appointment status
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: appointment_id
 *         required: true
 *         schema:
 *           type: string
 */



// router.post("/create-appointment",Authmiddleware,authorizeRoles("admin", "receptionist"), createAppointment);
// router.get("/my-appointments",Authmiddleware,authorizeRoles("dentist"), getMyAppointments);
// router.get("/get-single-appointment/:appointment_id",Authmiddleware,authorizeRoles("dentist"), getSingleAppointment);
// router.put("/update-appointment-status/:appointment_id",Authmiddleware,authorizeRoles("admin", "receptionist"), updateAppointmentStatus);


router.post(
  "/",
  Authmiddleware,
  authorizeRoles("admin", "receptionist"),
  createAppointment
);

router.get(
  "/me",
  Authmiddleware,
  authorizeRoles("dentist"),
  getMyAppointments
);

router.get(
  "/:appointment_id",
  Authmiddleware,
  authorizeRoles("dentist"),
  getSingleAppointment
);

router.patch(
  "/:appointment_id/status",
  Authmiddleware,
  authorizeRoles("admin", "receptionist"),
  updateAppointmentStatus
);

module.exports = router;
const express = require("express");
const router = express.Router();
const {
  createPatient,
  getSinglePatient,
  updatePatient,
  deletePatient
} = require("../controller/patientController");
const { authorizeRoles, Authmiddleware } = require("../middleware/auth");


/**
 * @swagger
 * tags:
 *   name: Patients
 */

/**
 * @swagger
 * /register_patient:
 *   post:
 *     summary: Create patient
 *     tags: [Patients]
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
 *                 example: Jane Doe
 *               phone:
 *                 type: string
 *                 example: 08012345678
 *               gender:
 *                 type: string
 *                 example: female
 *               date_of_birth:
 *                 type: date
 *                 example: 1990-01-01
 */



/**
 * @swagger
 * /getSinglePatient/{patient_id}:
 *   get:
 *     summary: Get patient
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patient_id
 *         required: true
 *         schema:
 *           type: string
 */



/**
 * @swagger
 * /updatePatient/{patient_id}:
 *   put:
 *     summary: Update patient
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patient_id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullname:
 *                 type: string
 *               phone:
 *                 type: string
 *               date_of_birth:
 *                 type: date
 */


/**
 * @swagger
 * /deletePatient/{patient_id}:
 *   delete:
 *     summary: Delete patient
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: patient_id
 *         required: true
 *         schema:
 *           type: string
 */


// router.post("/register_patient",Authmiddleware, authorizeRoles("admin", "receptionist"), createPatient);
// router.get("/getSinglePatient/:patient_id",Authmiddleware, authorizeRoles("admin", "receptionist"), getSinglePatient);
// router.put("/updatePatient/:patient_id", Authmiddleware, authorizeRoles("admin", "receptionist"), updatePatient);
// router.delete("/deletePatient/:patient_id", Authmiddleware, authorizeRoles("admin"), deletePatient);

router.post(
  "/",
  Authmiddleware,
  authorizeRoles("admin", "receptionist"),
  createPatient
);

router.get(
  "/:patient_id",
  Authmiddleware,
  authorizeRoles("admin", "receptionist"),
  getSinglePatient
);

router.put(
  "/:patient_id",
  Authmiddleware,
  authorizeRoles("admin", "receptionist"),
  updatePatient
);

router.delete(
  "/:patient_id",
  Authmiddleware,
  authorizeRoles("admin"),
  deletePatient
);

module.exports = router;
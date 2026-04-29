const { CreatePatientSchema, UpdatePatientSchema } = require("../validation/patientValidation");
const { Patient } = require("../../models");
const { v4: uuidv4 } = require("uuid");
const {SendMailToUser} = require("../services/EmailService");



const createPatient = async (req, res) => {

  console.log("User role in createPatient:", req.role);
  try {
    if (!["admin", "receptionist"].includes(req.role)) {
      return res.status(403).json({
        status: false,
        message: "Unauthorized",
      });
    }



    const {error, value} = CreatePatientSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: false,
        message: error.details[0].message || "Validation error",
      });
    }

    // no duplicate patient
    const existingPatient = await Patient.findOne({
      where: { email: value.email },
    });

    if (existingPatient) {
      return res.status(400).json({
        status: false,
        message: "Patient already exists",
      });
    }

    

const patient_id = uuidv4();

    const patient = await Patient.create({
      patient_id,
      fullname: value.fullname,
      email: value.email,
      phone: value.phone,
      gender: value.gender,
      date_of_birth: value.date_of_birth,
    });

    const PatientPayload = {
      fullname: patient.fullname,
      email: patient.email,
    };

    await SendMailToUser(
      patient.email,
      "Welcome to Our Dental Clinic",
      PatientPayload,
      "welcomeEmailTemplate",
    );
    res.status(201).json({
      status: true,
      message: "Patient created successfully",
      data: patient,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Error creating patient",
    });
  }
};



const getSinglePatient = async (req, res) => {
  try {
    const { patient_id } = req.params;

    const patient = await Patient.findOne({
      where: { patient_id },
    });

    if (!patient) {
      return res.status(404).json({
        status: false,
        message: "Patient not found",
      });
    }

    res.status(200).json({
      status: true,
      data: patient,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Error fetching patient",
    });
  }
};


const updatePatient = async (req, res) => {
  try {
    const { patient_id } = req.params;

    const patient = await Patient.findOne({
      where: { patient_id },
    });

    if (!patient) {
      return res.status(404).json({
        status: false,
        message: "Patient not found",
      });
    }

    const {error, value} = UpdatePatientSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: false,
        message: error.details[0].message || "Validation error",
      });
    }   


    await patient.update({
      fullname: value.fullname || patient.fullname,
      email: value.email || patient.email,
      phone: value.phone || patient.phone,
      gender: value.gender || patient.gender,
      date_of_birth: value.date_of_birth,
    });

    res.status(200).json({
      status: true,
      message: "Patient updated successfully",
      data: patient,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Error updating patient",
    });
  }
};


const deletePatient = async (req, res) => {
  try {
    const { patient_id } = req.params;

    const patient = await Patient.findOne({
      where: { patient_id },
    });

    if (!patient) {
      return res.status(404).json({
        status: false,
        message: "Patient not found",
      });
    }

    //  only admin can delete
    if (req.user.role !== "admin") {
      return res.status(403).json({
        status: false,
        message: "Only admin can delete patient",
      });
    }

    await patient.destroy();

    res.status(200).json({
      status: true,
      message: "Patient deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Error deleting patient",
    });
  }
};


module.exports = {
  createPatient,
  getSinglePatient,
  updatePatient,
  deletePatient
};

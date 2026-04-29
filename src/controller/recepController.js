
const { Appointment, Patient, User, Dentist} = require("../../models");
const { v4: uuidv4 } = require("uuid");
const { createAppointmentSchema } = require("../validation/appointmentValidation");
const {SendMailToUser} = require("../services/EmailService");

const createAppointment = async (req, res) => {
  console.log("Create appointment request body:", req.body);
  console.log("Authenticated user:", req.user);
  console.log("User role2:", req.role);
  try {
    // Only receptionist allowed
    if (req.role !== "receptionist") {
      return res.status(403).json({
        status: false,
        message: "Only receptionists can create appointments",
      });
    }

    const {error, value} = createAppointmentSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: false,
        message: error.details[0].message || "Validation error",
      });
    }
    //  Prevent past booking
    if (new Date(value.appointment_date) < new Date()) {
      return res.status(400).json({
        status: false,
        message: "Cannot book appointment in the past",
      });
    }

    //  Check patient exists
    const patient = await Patient.findOne({ where: { patient_id: value.patient_id } });
    if (!patient) {
      return res.status(404).json({
        status: false,
        message: "Patient not found",
      });
    }

    //  Check dentist exists
    const dentist = await Dentist.findOne({
      where: { dentist_id: value.dentist_id, },
    });

    if (!dentist) {
      return res.status(404).json({
        status: false,
        message: "Dentist not found",
      });
    }

    //  Prevent double booking
    const existingAppointment = await Appointment.findOne({
      where: {
        dentist_id: value.dentist_id,
        appointment_date: value.appointment_date,
      },
    });

    if (existingAppointment) {
      return res.status(400).json({
        status: false,
        message:
          "This dentist already has an appointment at the specified date and time",
      });
    }
    const PatientPayload = {
      fullname: patient.fullname,
      email: patient.email,
      dentistName: dentist.fullname,
      appointmentDate: value.appointment_date,
    };
    const DentistPayload = {
      fullname: dentist.fullname,
      email: dentist.email,
      patientName: patient.fullname,
      appointmentDate: value.appointment_date,
    };

    await SendMailToUser(
      patient.email,
      "Welcome to our Dental Clinic",
      PatientPayload,
      "AppointmentCreated",
    );

    await SendMailToUser(
      dentist.email,
      "Welcome to our Dental Clinic",
      DentistPayload,
      "DoctorAppointmentCreated"
    );
    //  Create appointment
    const appointment = await Appointment.create({
      appointment_id: uuidv4(),
      patient_id: value.patient_id,
      dentist_id: value.dentist_id,
      receptionist_id: req.user.user_id,
      appointment_date: value.appointment_date,
      status: "pending", 
    });

    res.status(201).json({
      status: true,
      message: "Appointment created successfully",
      data: appointment,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Error creating appointment",
    });
  }
};

const deleteAppointment = async (req, res) => {
  try {
    const { appointment_id } = req.params;

    const appointment = await Appointment.findOne({
      where: { appointment_id },
    });

    if (!appointment) {
      return res.status(404).json({
        status: false,
        message: "Appointment not found",
      });
    }

    if(!["receptionist", "admin"].includes(req.user.role)) {
      return res.status(403).json({
        status: false,
        message: "Only receptionists or admins can delete appointments",
      });
    }

    await appointment.destroy();

    res.status(200).json({
      status: true,
      message: "Appointment deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Error deleting appointment",
    });
  }
};



const updateAppointmentStatus = async (req, res) => {
const Role = req.role;
  try {
    const { appointment_id } = req.params;
    const { status } = req.body;

    //  find appointment
    const appointment = await Appointment.findOne({
      where: { appointment_id },
    });

    if (!appointment) {
      return res.status(404).json({
        status: false,
        message: "Appointment not found",
      });
    }

    //  prevent editing completed
    if (appointment.status === "completed") {
      return res.status(400).json({
        status: false,
        message: "Completed appointment cannot be changed",
      });
    }

    console.log("userrrr", Role);
    //  ROLE CONTROL
    if (Role === "receptionist") {
      if (!["confirmed", "cancelled"].includes(status)) {
        return res.status(403).json({
          status: false,
          message: "Receptionist can only confirm or cancel",
        });
      }
    } 
    
    else if (Role === "dentist") {
      if (status !== "completed") {
        return res.status(403).json({
          status: false,
          message: "Dentist can only mark as completed",
        });
      }
    } 
    
    // else if (Role === "admin") {
    //    admin can do anything
    // } 
    
    else {
      return res.status(403).json({
        status: false,
        message: "Unauthorized role",
      });
    }

    //  update status
    appointment.status = status;
    await appointment.save();

    //  get patient & dentist
    const patient = await Patient.findOne({
      where: { patient_id: appointment.patient_id },
    });

    const dentist = await Dentist.findOne({
      where: { dentist_id: appointment.dentist_id },

    });

    console.log("see patient", patient);
    console.log("see dentist", dentist);
    const PatientPayload = {
      fullname: patient.fullname || patient.dataValues.fullname,
      email: patient.email || patient.dataValues.email,
      dentistName: dentist.fullname || dentist.dataValues.fullname,
      appointmentDate: appointment.appointment_date,
    };

    const DentistPayload = {
      fullname: dentist.fullname || dentist.dataValues.fullname,
      email: dentist.email || dentist.dataValues.email,
      patientName: patient.fullname || patient.dataValues.fullname,
      appointmentDate: appointment.appointment_date,
    };
    // SEND EMAIL
    try {
      if (status === "confirmed") {
        await SendMailToUser(
          patient.email,
          "Welcome to our Dental Clinic",
          PatientPayload,
          "appointmentconfirmed",
        );

        await SendMailToUser(
          dentist.email,
          "Welcome to our Dental Clinic",
          DentistPayload,
          "doctorAppointmentConfirmed"
        );
      }

      if (status === "cancelled") {
         await SendMailToUser(
          patient.email,
          "Welcome to our Dental Clinic",
          PatientPayload,
          "appointmentcancelled",
        );

          await SendMailToUser(
          dentist.email,
          "Welcome to our Dental Clinic",
          DentistPayload,
          "doctorAppointmentCancelled"
        );
      }

      if (status === "completed") {
          await SendMailToUser(
          patient.email,
          "Welcome to our Dental Clinic",
          PatientPayload,
          "appointmentcompleted",
        );
      }

    } catch (err) {
      console.log("Email error:", err.message);
    }

    
    res.status(200).json({
      status: true,
      message: `Appointment ${status} successfully`,
      data: appointment,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Error updating appointment",
    });
  }
};




module.exports = { 
    createAppointment,
    updateAppointmentStatus,
      deleteAppointment
 };
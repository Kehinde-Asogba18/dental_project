const bcrypt = require("bcryptjs");
const { User, Dentist, Receptionist } = require("../../models");
const { CreateAdminSchema } = require("../validation/adminValidation");
const { v4: uuidv4 } = require("uuid");
const { Op } = require("sequelize");
const { CreateStaffSchema } = require("../validation/adminValidation");
const { SendMailToUser } = require("../services/EmailService");
const e = require("express");

const createAdmin = async (req, res) => {
  const { error, value } = CreateAdminSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      status: false,
      message: error.details[0].message || "Validation error",
    });
  }

  try {
    const existingAdmin = await User.findOne({ where: { email: value.email } });

    if (existingAdmin) {
      return res.status(400).json({
        status: false,
        message: "Admin with this email already exists",
      });
    }

    const passwordSalt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(value.password, passwordSalt);
    const admin_id = uuidv4();

    await User.create({
      user_id: admin_id,
      fullname: value.fullname,
      email: value.email,
      passwordhash: passwordHash,
      passwordsalt: passwordSalt,
      role: "admin",
    });

    res.status(201).json({
      status: true,
      message: "Admin created successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while creating the admin" || error.message,
    });
  }
};


const createStaff = async (req, res) => {
  const { error, value } = CreateStaffSchema.validate(req.body);

  if (error) {
    return res.status(400).json({
      status: false,
      message: error.details[0].message || "Validation error",
    });
  }

  try {
    if (value.role !== "dentist" && value.role !== "receptionist") {
      return res.status(400).json({
        status: false,
        message: "Role must be either 'dentist' or 'receptionist'",
      });
    }

    const existingStaff = await User.findOne({ where: { email: value.email } });
    console.log("Existing staff:", existingStaff);

    if (existingStaff) {
      return res.status(400).json({
        status: false,
        message: "Staff with this email already exists",
      });
    }

    const passwordSalt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(value.password, passwordSalt);
    const dentist_id = uuidv4();
    const receptionist_id = uuidv4();
    const user_id = uuidv4();

    const newUser = await User.create({
      user_id: user_id,
      fullname: value.fullname,
      email: value.email,
      passwordhash: passwordHash,
      passwordsalt: passwordSalt,
      role: value.role,
    });

    if (value.role === "dentist") {
      await Dentist.create({
        dentist_id: dentist_id,
        user_id: newUser.user_id,
        fullname: value.fullname,
      email: value.email,

      });
    }

    if (value.role === "receptionist") {
      await Receptionist.create({
        receptionist_id: receptionist_id,
        user_id: newUser.user_id,
        fullname: value.fullname,
      email: value.email,
    
      });
    }

    console.log("New user created:", newUser);

    const Payload = {
      fullname: newUser.fullname,
      email: newUser.email,
      password: value.password,
      role: newUser.role,
    };
await SendMailToUser(
      newUser.email,
      "Welcome to our Dental Clinic",
      Payload,
      "sendPasswordEmailTemplate",
    );


    res.status(201).json({
      status: true,
      message: `${value.role} created successfully`,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while creating the staff" || error.message,
      error: error.message,
    });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const totalPatients = await Patient.count();
    const totalStaff = await User.count({
      where: {
        role: ["dentist", "receptionist"],
      },
    });

    const totalAppointments = await Appointment.count();

    const pending = await Appointment.count({
      where: { status: "pending" },
    });

    const confirmed = await Appointment.count({
      where: { status: "confirmed" },
    });

    const completed = await Appointment.count({
      where: { status: "completed" },
    });

    res.json({
      totalPatients,
      totalStaff,
      totalAppointments,
      pending,
      confirmed,
      completed,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// const getAllStaff = async (req, res) => {
//   try {
//     const Allstaff = await User.findAll({
//       where: { role: ["dentist", "receptionist"] },
//     });
//     res.status(200).json({
//       status: true,
//       count: Allstaff.length,
//       message: "Staff fetched successfully",
//       data: Allstaff,
//     });
//   } catch (error) {
//     res.status(500).json({
//       status: false,
//       message: "An error occurred while fetching staff" || error.message,
//     });
//   }
// };


const getAllStaff = async (req, res) => {
  try {
    const allStaff = await user.findAll({
      where: {
        role: {
          [Op.in]: ["dentist", "receptionist"]
        }
      },
      attributes: ["user_id", "fullname", "email", "role"],
    });

    res.status(200).json({
      status: true,
      count: allStaff.length,
      message: "Staff fetched successfully",
      data: allStaff,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "An error occurred while fetching staff",
    });
  }
};

const getStaffById = async (req, res) => {
  const { user_id } = req.params;
  try {
    const GetSingleStaff = await user.findOne({
      where: { user_id },
    });

    if (!GetSingleStaff) {
      return res.status(404).json({
        status: false,
        message: "Staff not found",
      });
    }
    res.status(200).json({
      status: true,
      message: "Staff fetched successfully",
      data: GetSingleStaff,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while fetching staff" || error.message,
    });
  }
};

const deleteStaff = async (req, res) => {
  const { user_id } = req.params;
  try {
    const staffToDelete = await user.findOne({ where: { user_id } });

    if (!staffToDelete) {
      return res.status(404).json({
        status: false,
        message: "Staff not found",
      });
    }

    if (staffToDelete.role === "admin") {
      return res.status(403).json({
        status: false,
        message: "Cannot delete an admin",
      });
    }

    if (staffToDelete.role === "dentist") {
      await Dentist.destroy({ where: { user_id } });
    }

    if (staffToDelete.role === "receptionist") {
      await receptionist.destroy({ where: { user_id } });
    }
    await user.destroy({ where: { user_id } });
    res.status(200).json({
      status: true,
      message: "Staff deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while deleting staff" || error.message,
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

module.exports = {
  createAdmin,
  createStaff,
  getAllStaff,
  getStaffById,
    deleteStaff,
  deleteAppointment,
  getDashboardStats
};

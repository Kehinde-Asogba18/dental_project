const { Appointment } = require("../../models");


const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      where: {
        dentist_id: req.user.user_id,
      },
      include: [
        {
          model: Patient,
          attributes: ["patient_id", "fullname", "email"],
        },
      ],
      order: [["appointment_date", "ASC"]],
    });

    res.status(200).json({
      status: true,
      count: appointments.length,
      data: appointments,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Error fetching your appointments",
    });
  }
};


const getSingleAppointment = async (req, res) => {
  try {
    const { appointment_id } = req.params;

    const appointment = await Appointment.findOne({
      where: { appointment_id },
      include: [Patient, User],
    });

    if (!appointment) {
      return res.status(404).json({
        status: false,
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      status: true,
      data: appointment,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message || "Error fetching appointment",
    });
  }
};

module.exports = {
  getMyAppointments,
  getSingleAppointment
};
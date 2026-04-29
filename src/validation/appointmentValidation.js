const joi = require("joi");

const createAppointmentSchema = joi.object({    
    patient_id: joi.string().required().messages({
        "any.required": "Patient ID is required",
        "string.empty": "Patient ID cannot be empty",
    }),
    dentist_id: joi.string().required().messages({
        "any.required": "Dentist ID is required",
        "string.empty": "Dentist ID cannot be empty",
    }),
    appointment_date: joi.date().required().messages({
        "any.required": "Appointment date is required",
        "date.format": "Invalid date format",
    }),
});

module.exports = {
    createAppointmentSchema
    
}
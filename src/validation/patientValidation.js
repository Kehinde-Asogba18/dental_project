const joi = require("joi");

const CreatePatientSchema = joi.object({
  fullname: joi.string().min(2).required().messages({
    "string.base": "Full name should be a type of text",
    "string.empty": "Full name cannot be empty",
    "any.required": "Full name is required"
  }),
  email: joi.string().email().required().messages({
    "string.email": "Please provide a valid email",
    "any.required": "Email is required"
  }),
  phone: joi.string().required().messages({
    "string.empty": "Phone number cannot be empty",
    "any.required": "Phone number is required"
  }),
  gender: joi.string().valid("male", "female", "other").required().messages({
    "any.only": "Gender must be either 'male', 'female', or 'other'",
    "any.required": "Gender is required"
  }),
  date_of_birth: joi.date().required().messages({
    "date.base": "Please provide a valid date of birth",
    "any.required": "Date of birth is required"
  }),
});


const UpdatePatientSchema = joi.object({
  fullname: joi.string().min(2).messages({
    "string.base": "Full name should be a type of text",    
    "string.empty": "Full name cannot be empty",
  }),
  email: joi.string().email().messages({
    "string.email": "Please provide a valid email",
  }),
  phone: joi.string().messages({
    "string.empty": "Phone number cannot be empty",
    
  }),
 
  date_of_birth: joi.date().optional().messages({
    "date.base": "Please provide a valid date of birth",
  }),
});


module.exports = {
  CreatePatientSchema,
    UpdatePatientSchema
};
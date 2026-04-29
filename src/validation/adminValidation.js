const joi = require("joi");

const CreateAdminSchema = joi.object({
  fullname: joi.string().min(2).max(100).required().messages({
    "string.base": "Full name should be a type of text",
    "string.empty": "Full name cannot be empty",
    "any.required": "Full name is required"
  }),
  email: joi.string().email().required().messages({
    "string.base": "Email should be a type of text",
    "string.empty": "Email cannot be empty",
    "any.required": "Email is required"
  }),
  password: joi.string().min(6).max(100).required().messages({
    "string.base": "Password should be a type of text",
    "string.empty": "Password cannot be empty",
    "any.required": "Password is required"
  }),

});


const CreateStaffSchema = joi.object({
  fullname: joi.string().min(2).max(100).required().messages({
    "string.base": "Full name should be a type of text",    
    "string.empty": "Full name cannot be empty",
    "any.required": "Full name is required"
  }),
    email: joi.string().email().required().messages({
    "string.base": "Email should be a type of text",
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email address",
    "any.required": "Email is required"
  }),
  password: joi.string().min(6).max(100).required().messages({
    "string.base": "Password should be a type of text",
    "string.min": "Password should be at least 6 characters",
    "string.empty": "Password cannot be empty",
    "any.required": "Password is required"  
    }),
    role: joi.string().valid("dentist", "receptionist").required().messages({
    "string.base": "Role should be a type of text",
    "string.empty": "Role cannot be empty",
    "any.only": "Role must be either 'dentist' or 'receptionist'",
    "any.required": "Role is required"
  }),
});

module.exports = {
  CreateAdminSchema,
  CreateStaffSchema
};
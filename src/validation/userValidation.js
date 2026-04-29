const Joi = require("joi");

const SignupSchema = Joi.object({
  fullname: Joi.string().min(3).max(50).required().messages({
    "string.base": "Full name should be a type of text",
    "string.empty": "Full name cannot be empty",
    "string.min": "Full name should be at least 3 characters",
    "string.max": "Full name should not exceed 50 characters",
    "any.required": "Full name is required",
  }),
  email: Joi.string()
  .email()
  .required().messages({
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email address",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(6).required().messages({
    "string.base": "Password should be a type of text",
    "string.empty": "Password cannot be empty",
    "string.min": "Password should be at least 6 characters",
    "any.required": "Password is required",
  }),
  role: Joi
    .string()
    .valid("patient").optional()
    .required().messages({
      "string.base": "Role should be a type of text",
      "string.empty": "Role cannot be empty",
      "any.only": "Role must be one of 'dentist', 'receptionist', or 'patient'",
    }),
});


const LoginSchema = Joi.object({
  email: Joi.string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required()
    .messages({
      "string.email": `email format is invalid`,
      "string.empty": `email cannot be an empty field`,
      "any.required": `email is a required`,
    }),
  password: Joi.string().min(6).required().messages({
    "string.empty": `password cannot be an empty`,
    "string.min": `password should have a minimum length of 6 characters`,
    "any.required": `password is a required`,
  }),
});





module.exports = {
  SignupSchema,
  LoginSchema,
};
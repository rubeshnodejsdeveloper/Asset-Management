const Joi = require("joi");

// CREATE VALIDATION
const createEmployeeSchema = Joi.object({
  first_name: Joi.string().min(2).max(50).required(),

  last_name: Joi.string().max(50).allow("", null),

  email: Joi.string().email().required(),

  phone_number: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .message("Phone number must be 10 digits")
    .allow("", null),

  designation: Joi.string().max(50).allow("", null),

  status: Joi.string().valid("active", "inactive").default("active"),

  date_of_joining: Joi.date().optional(),

  date_of_leaving: Joi.date().optional()
});

// UPDATE VALIDATION
const updateEmployeeSchema = Joi.object({
  first_name: Joi.string().min(2).max(50),

  last_name: Joi.string().max(50).allow("", null),

  email: Joi.string().email(),

  phone_number: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .message("Phone number must be 10 digits")
    .allow("", null),

  designation: Joi.string().max(50).allow("", null),

  status: Joi.string().valid("active", "inactive"),

  date_of_joining: Joi.date().optional(),

  date_of_leaving: Joi.date().optional()
});

module.exports = {
  createEmployeeSchema,
  updateEmployeeSchema
};
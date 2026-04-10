const Joi = require("joi");

const baseSchema = {
  first_name: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .pattern(/^[a-zA-Z\s]+$/)
    .required()
    .messages({
      "string.empty": "First name is required",
      "string.min": "First name must be at least 2 characters",
      "string.max": "First name must be less than 50 characters",
      "string.pattern.base": "First name can only contain letters"
    }),

  last_name: Joi.string()
    .trim()
    .max(50)
    .pattern(/^[a-zA-Z\s]*$/)
    .allow("", null)
    .messages({
      "string.max": "Last name must be less than 50 characters",
      "string.pattern.base": "Last name can only contain letters"
    }),

  email: Joi.string()
    .trim()
    .email()
    .required()
    .messages({
      "string.email": "Invalid email format",
      "string.empty": "Email is required"
    }),

  phone_number: Joi.string()
    .trim()
    .pattern(/^[0-9]{10}$/)
    .allow("", null)
    .messages({
      "string.pattern.base": "Phone number must be exactly 10 digits"
    }),

  designation: Joi.string()
    .trim()
    .max(50)
    .allow("", null)
    .messages({
      "string.max": "Designation must be less than 50 characters"
    }),

  status: Joi.string()
    .valid("active", "inactive")
    .default("active"),

  date_of_joining: Joi.date()
    .optional()
    .messages({
      "date.base": "Invalid joining date"
    }),

  date_of_leaving: Joi.date()
    .optional()
    .greater(Joi.ref("date_of_joining"))
    .messages({
      "date.base": "Invalid leaving date",
      "date.greater": "Leaving date must be after joining date"
    })
};

// CREATE
const createEmployeeSchema = Joi.object(baseSchema)
  .options({
    abortEarly: false,
    stripUnknown: true
  })
  .unknown(false);

// UPDATE 
const updateEmployeeSchema = Joi.object(baseSchema)
  .fork(Object.keys(baseSchema), (field) => field.optional())
  .options({
    abortEarly: false,
    stripUnknown: true
  })
  .unknown(false);

module.exports = {
  createEmployeeSchema,
  updateEmployeeSchema
};
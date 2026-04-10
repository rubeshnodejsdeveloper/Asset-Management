const Joi = require("joi");

const schema = {
  asset_category_id: Joi.number()
    .integer()
    .required()
    .messages({
      "any.required": "Category is required",
      "number.base": "Category must be a number"
    }),

  serial_number: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .pattern(/^[a-zA-Z0-9\-_/]+$/)
    .required()
    .messages({
      "string.empty": "Serial number cannot be empty",
      "string.min": "Serial number too short",
      "string.max": "Serial number too long",
      "string.pattern.base": "Invalid serial number format"
    }),

  make: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .allow("", null)
    .default(null),

  model: Joi.string()
    .trim()
    .min(1)
    .max(50)
    .allow("", null)
    .default(null),

  purchase_price: Joi.number()
    .precision(2)
    .min(0)
    .max(100000000)
    .allow(null)
    .messages({
      "number.base": "Invalid price",
      "number.min": "Price cannot be negative"
    }),

  branch_id: Joi.number()
    .integer()
    .required()
    .messages({
      "any.required": "Branch is required"
    }),

  status: Joi.string()
    .valid("in_stock", "issued", "scrap")
    .default("in_stock"),

  asset_file: Joi.any() // file validation handled in multer/controller
};

const baseSchema = Joi.object(schema)
  .options({ convert: true, stripUnknown: true })
  .unknown(false);

const createSchema = baseSchema;
const updateSchema = baseSchema.fork(
  Object.keys(schema),
  (field) => field.optional()
);

module.exports = { createSchema, updateSchema };
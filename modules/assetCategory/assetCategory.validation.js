const Joi = require("joi");

const baseSchema = {
  category_name: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .pattern(/^[a-zA-Z0-9\s\-_&()]+$/)
    .required()
    .messages({
      "string.empty": "Category name is required",
      "string.min": "Category name must be at least 2 characters",
      "string.max": "Category name must be less than 50 characters",
      "string.pattern.base": "Invalid characters in category name"
    }),

  description: Joi.string()
    .trim()
    .max(255)
    .allow("", null)
    .messages({
      "string.max": "Description cannot exceed 255 characters"
    })
};

const createSchema = Joi.object(baseSchema)
  .options({ convert: true, stripUnknown: true })
  .unknown(false);

const updateSchema = Joi.object(baseSchema)
  .fork(Object.keys(baseSchema), (field) => field.optional())
  .options({ convert: true, stripUnknown: true })
  .unknown(false);

module.exports = { createSchema, updateSchema };
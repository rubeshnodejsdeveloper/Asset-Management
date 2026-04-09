const Joi = require("joi");

const createSchema = Joi.object({
  category_name: Joi.string().min(2).max(50).required(),
  description: Joi.string().allow("", null)
});

const updateSchema = Joi.object({
  category_name: Joi.string().min(2).max(50),
  description: Joi.string().allow("", null)
});

module.exports = { createSchema, updateSchema };
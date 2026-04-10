const Joi = require("joi");

const schema = {
  asset_category_id: Joi.number().required(),
  serial_number: Joi.string().required(),
  make: Joi.string().allow("", null),
  model: Joi.string().allow("", null),
  purchase_price: Joi.number().precision(2).allow(null, "").optional(),
  branch_id: Joi.number().allow(null),
  status: Joi.string().valid("in_stock", "issued", "scrap")
};

const createSchema = Joi.object(schema).options({ convert: true });
const updateSchema = Joi.object(schema).options({ convert: true });

module.exports = { createSchema, updateSchema };
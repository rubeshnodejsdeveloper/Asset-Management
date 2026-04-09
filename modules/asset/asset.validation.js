const Joi = require("joi");

const createSchema = Joi.object({
  asset_category_id: Joi.number().required(),
  serial_number: Joi.string().required(),
  make: Joi.string().allow("", null),
  model: Joi.string().allow("", null),
  purchase_price: Joi.number().precision(2).optional(),
  branch_id: Joi.number().allow(null),
  status: Joi.string().valid("in_stock", "issued", "scrap")
});

module.exports = { createSchema };
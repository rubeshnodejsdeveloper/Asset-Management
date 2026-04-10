const Joi = require('joi');

const issueSchema = Joi.object({
    asset_id: Joi.number().required(),
    employee_id: Joi.number().required(),
    remarks: Joi.string().allow('', null)
});

const returnSchema = Joi.object({
    asset_id: Joi.number().required(),
    remarks: Joi.string().allow('', null)
});

module.exports = {
    issueSchema,
    returnSchema
};
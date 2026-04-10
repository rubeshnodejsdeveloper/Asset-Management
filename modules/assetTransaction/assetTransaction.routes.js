const express = require('express');
const router = express.Router();

const controller = require('./assetTransaction.controller');
const validate = require('../../middlewares/validation.middleware');
const { issueSchema, returnSchema } = require('./assetTransaction.validation');

router.post('/issue', validate(issueSchema), controller.issue);
router.post('/return', validate(returnSchema), controller.return);

module.exports = router;
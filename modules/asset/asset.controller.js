const service = require("./asset.service");
const logger = require("../../utils/logger");

exports.create = async (req, res, next) => {
    try {

        // IMPORTANT: clone body
        let data = { ...req.body };

        // FORCE ADD branch_id (CRITICAL FIX)
        data.branch_id = req.body.branch_id || req.body['branch_id'];

        // Handle empty
        if (!data.branch_id || data.branch_id === "") {
            data.branch_id = null;
        } else {
            data.branch_id = parseInt(data.branch_id);
        }

        if (data.purchase_price) {
            data.purchase_price = parseFloat(data.purchase_price);
        }

        if (req.file) {
            data.asset_file = req.file.path;
        }

        const result = await service.create(data);

        res.json({ success: true, data: result });

    } catch (err) {
        next(err);
    }
};

exports.list = async (req, res, next) => {
    try {
        const data = await service.getAll(req.query);
        res.json(data);
    } catch (err) {
        next(err);
    }
};
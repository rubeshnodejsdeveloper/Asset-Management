const service = require("./asset.service");
const logger = require("../../utils/logger");

exports.create = async (req, res, next) => {
    try {
        const data = req.body;

        if (req.file) {
            data.asset_file = req.file.path;
        }

        const result = await service.create(data);

        logger.info("Asset created");

        res.json({ success: true, data: result });
    } catch (err) {
        next(err);
    }
};

exports.list = async (req, res, next) => {
    try {
        const data = await service.getAll();
        res.json(data);
    } catch (err) {
        next(err);
    }
};
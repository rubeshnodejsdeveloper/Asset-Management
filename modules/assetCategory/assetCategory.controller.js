const service = require("./assetCategory.service");
const logger = require("../../utils/logger");

exports.create = async (req, res, next) => {
    try {
        const data = await service.create(req.body);
        logger.info("Asset Category Created");
        res.json({ success: true, data });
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

exports.update = async (req, res, next) => {
    try {
        await service.update(req.params.id, req.body);
        logger.info("Asset Category Updated");
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};
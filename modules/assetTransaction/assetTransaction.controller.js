const service = require('./assetTransaction.service');

exports.issue = async (req, res, next) => {
    try {

        console.log("Issue Request:", req.body);

        const result = await service.issueAsset(req.body);

        res.json({
            success: true,
            message: result.message
        });

    } catch (err) {
        next(err);
    }
};

exports.return = async (req, res, next) => {
    try {

        console.log("Return Request:", req.body);

        const result = await service.returnAsset(req.body);

        res.json({
            success: true,
            message: result.message
        });

    } catch (err) {
        next(err);
    }
};

exports.scrap = async (req, res, next) => {
    try {

        await service.scrapAsset(req.body);

        res.json({
            success: true,
            message: "Asset Scrapped Successfully"
        });

    } catch (err) {
        next(err);
    }
};

exports.history = async (req, res, next) => {
    try {

        const asset_id = req.params.id;

        const data = await service.getAssetHistory(asset_id);

        res.json(data);

    } catch (err) {
        next(err);
    }
};
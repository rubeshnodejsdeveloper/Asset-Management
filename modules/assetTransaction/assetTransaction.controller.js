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
const service = require("./stock.service");

const { Asset, AssetCategory, Sequelize } = require("../../models");

exports.getStock = async () => {

    const assets = await Asset.findAll({
        where: { status: "in_stock" },

        attributes: [
            "asset_id",
            "serial_number",
            "purchase_price",
            "asset_category_id"
        ],

        include: [{
            model: AssetCategory,
            attributes: ["category_name"]
        }]
    });

    //PROPER TOTAL VALUE CALCULATION
    const totalValue = await Asset.sum("purchase_price", {
        where: { status: "in_stock" }
    });

    return {
        assets,
        totalValue: Number(totalValue || 0), 
        totalCount: assets.length
    };
};

exports.list = async (req, res, next) => {
    try {
        const data = await service.getStock(req.query);
        res.json(data);
    } catch (err) {
        next(err);
    }
};

exports.view = (req, res) => {
    res.render("stock/list", {
        activePage: "stock"
    });
};
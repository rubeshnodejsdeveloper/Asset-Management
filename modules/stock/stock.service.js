const { Asset, AssetCategory } = require("../../models");
const { Sequelize } = require("sequelize");

exports.getStock = async () => {

    const assets = await Asset.findAll({
        where: { status: "in_stock" },

        include: [{
            model: AssetCategory,
            attributes: ["category_name"]
        }]
    });

    // ✅ TOTAL VALUE
    const totalValue = await Asset.sum("purchase_price", {
        where: { status: "in_stock" }
    });

    return {
        assets,
        totalValue: totalValue || 0,
        totalCount: assets.length
    };
};
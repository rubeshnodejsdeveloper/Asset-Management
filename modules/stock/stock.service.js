const { Asset, AssetCategory, Branch } = require("../../models");

exports.getStock = async () => {

    // STEP 1: GET STOCK ASSETS (NO GROUP, NO COMPLEX QUERY)
    const assets = await Asset.findAll({
        where: {
            status: ['in_stock', 'issued']
        },
        include: [
            { model: AssetCategory, attributes: ["category_name"] },
            { model: Branch, attributes: ["branch_name"] }
        ],
        raw: false
    });

    // STEP 2: TOTAL VALUE
    let totalValue = 0;

    assets.forEach(a => {
        let price = parseFloat(a.purchase_price);
        if (!isNaN(price)) {
            totalValue += price;
        }
    });

    // STEP 3: BRANCH GROUPING (MANUAL)
    let branchMap = {};

    assets.forEach(a => {

        let branchName = a.Branch ? a.Branch.branch_name : "N/A";
        let price = parseFloat(a.purchase_price);
        if (isNaN(price)) price = 0;

        if (!branchMap[branchName]) {
            branchMap[branchName] = {
                branch_name: branchName,
                count: 0,
                total: 0
            };
        }

        branchMap[branchName].count += 1;
        branchMap[branchName].total += price;
    });

    // convert object → array
    const branchTotals = Object.values(branchMap);

    //  FINAL RESPONSE
    return {
        assets,
        totalValue: totalValue,
        totalCount: assets.length,
        branchTotals
    };
};
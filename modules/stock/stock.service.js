const { Asset, AssetCategory, Branch } = require("../../models");

exports.getStock = async (filters = {}) => {

    // =========================
    // STEP 0: BUILD WHERE FILTER
    // =========================
    let whereCondition = {
        status: ['in_stock', 'issued']
    };

    // ⭐ NEW: Branch filter support
    if (filters.branch_id) {
        whereCondition.branch_id = filters.branch_id;
    }

    if (filters.category_id) {
    whereCondition.category_id = filters.category_id;
    }

    if (filters.status) {
        whereCondition.status = filters.status;
    } else {
        whereCondition.status = ['in_stock', 'issued'];
    }

    // =========================
    // STEP 1: GET STOCK ASSETS
    // =========================
    const assets = await Asset.findAll({
        where: whereCondition,
        include: [
            {
                model: AssetCategory,
                attributes: ["category_name"]
            },
            {
                model: Branch,
                attributes: ["branch_name"]
            }
        ],
        raw: false
    });

    // =========================
    // STEP 2: TOTAL VALUE
    // =========================
    let totalValue = 0;

    assets.forEach(a => {
        let price = parseFloat(a.purchase_price);
        if (!isNaN(price)) {
            totalValue += price;
        }
    });

    // =========================
    // STEP 3: BRANCH GROUPING
    // =========================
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

    const branchTotals = Object.values(branchMap);

    // =========================
    // FINAL RESPONSE
    // =========================
    return {
        assets,
        totalValue,
        totalCount: assets.length,
        branchTotals
    };
};
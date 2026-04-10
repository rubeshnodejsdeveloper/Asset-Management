const { Asset } = require("../../models");

exports.create = async (data) => {

    // SERIAL NUMBER UNIQUE CHECK
    const existing = await Asset.findOne({
        where: { serial_number: data.serial_number }
    });

    if (existing) {
        throw new Error("Serial number already exists");
    }

    // FIX: convert price to number
    if (data.purchase_price) {
        data.purchase_price = parseFloat(data.purchase_price);
    }

    if (!data.branch_id) {
        data.branch_id = null;
    }    

    return await Asset.create(data);
};

exports.getAll = async (query) => {

    const where = {};

    if (query.status) {
        where.status = query.status;
    }

    return await Asset.findAll({ where });
};
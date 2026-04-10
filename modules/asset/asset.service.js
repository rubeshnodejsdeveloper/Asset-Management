const db = require("../../models"); // import full db

const Asset = db.Asset; // extract model properly

// CREATE
exports.create = async (data) => {

    const existing = await Asset.findOne({
        where: { serial_number: data.serial_number }
    });

    if (existing) {
        throw new Error("Serial number already exists");
    }

    if (data.purchase_price === "" || data.purchase_price === undefined) {
        data.purchase_price = null; // ✅ FIX
    } else {
        data.purchase_price = parseFloat(data.purchase_price);
    }

    if (!data.branch_id) {
        data.branch_id = null;
    }

    return await Asset.create(data);
};

// UPDATE
exports.update = async (id, data) => {

    const asset = await Asset.findByPk(id);

    if (!asset) {
        throw new Error("Asset not found");
    }

    // UNIQUE CHECK (exclude current)
    if (data.serial_number) {
        const existing = await Asset.findOne({
            where: { serial_number: data.serial_number }
        });

        if (existing && existing.asset_id != id) {
            throw new Error("Serial number already exists");
        }
    }

    // SAFE NUMBER
    if (data.purchase_price === "" || data.purchase_price === undefined) {
        data.purchase_price = null; // ✅ FIX
    } else {
        data.purchase_price = parseFloat(data.purchase_price);
    }

    // KEEP OLD FILE
    if (!data.asset_file) {
        delete data.asset_file;
    }

    await asset.update(data);

    return asset;
};

// GET ALL
exports.getAll = async (query) => {

    const where = {};

    if (query.status && query.status !== "") {

        const validStatus = ["in_stock", "issued", "scrap"];

        if (validStatus.includes(query.status)) {
            where.status = query.status;
        }
    }

    return await Asset.findAll({ where });
};
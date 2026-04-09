const { Asset } = require("../../models");

exports.create = async (data) => {

    // 🔥 SERIAL NUMBER UNIQUE CHECK
    const existing = await Asset.findOne({
        where: { serial_number: data.serial_number }
    });

    if (existing) {
        throw new Error("Serial number already exists");
    }

    return await Asset.create(data);
};

exports.getAll = async () => {
    return await Asset.findAll();
};
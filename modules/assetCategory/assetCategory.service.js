const { AssetCategory } = require("../../models");

exports.create = async (data) => {
    return await AssetCategory.create(data);
};

exports.getAll = async () => {
    return await AssetCategory.findAll({
        order: [["category_id", "DESC"]]
    });
};

exports.update = async (id, data) => {
    return await AssetCategory.update(data, {
        where: { category_id: id }
    });
};
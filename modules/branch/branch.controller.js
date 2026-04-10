const { Branch } = require('../../models');

exports.createBranch = async (data) => {
    return await Branch.create(data);
};

exports.getBranches = async () => {
    return await Branch.findAll({
        order: [['created_at', 'DESC']]
    });
};

exports.getBranchById = async (id) => {
    return await Branch.findByPk(id);
};

exports.updateBranch = async (id, data) => {

    const branch = await Branch.findByPk(id);

    if (!branch) {
        throw new Error("Branch not found");
    }

    await branch.update(data);

    return branch;
};
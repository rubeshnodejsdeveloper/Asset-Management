const { Employee } = require("../../models");

exports.createEmployee = async (data) => {
    return await Employee.create(data);
};

exports.getEmployees = async (query) => {
    const where = {};

    if (query.status) where.status = query.status;

    return await Employee.findAll({ where });
};

exports.updateEmployee = async (id, data) => {
    return await Employee.update(data, {
        where: { employee_id: id }
    });
};
const logger = require("../../utils/logger");
const employeeService = require("./employee.service");

exports.create = async (req, res, next) => {
    try {
        const data = await employeeService.createEmployee(req.body);
        logger.info("Employee created");
        res.json({ success: true, data });
    } catch (err) {
        next(err);
    }
};

exports.list = async (req, res, next) => {
    try {
        const data = await employeeService.getEmployees(req.query);
        res.json(data);
    } catch (err) {
        next(err);
    }
};

exports.update = async (req, res, next) => {
    try {
        await employeeService.updateEmployee(req.params.id, req.body);
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};
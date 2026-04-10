const router = require("express").Router();
const controller = require("./employee.controller");
const validate = require("../../middlewares/validation.middleware");

const {
  createEmployeeSchema,
  updateEmployeeSchema
} = require("./employee.validation");

// Logic
router.post("/",validate(createEmployeeSchema),controller.create);
router.put("/:id",validate(updateEmployeeSchema),controller.update);
router.get("/", controller.list);

// View
router.get("/view", (req, res) => {
  res.render("employee/list",{
        activePage: "employees"
    });
});

module.exports = router;
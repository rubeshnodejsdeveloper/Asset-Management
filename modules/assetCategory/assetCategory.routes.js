const router = require("express").Router();
const controller = require("./assetCategory.controller");
const validate = require("../../middlewares/validation.middleware");

const {
  createSchema,
  updateSchema
} = require("./assetCategory.validation");

router.post("/", validate(createSchema), controller.create);
router.put("/:id", validate(updateSchema), controller.update);
router.get("/", controller.list);

// UI
router.get("/view", (req, res) => {
    res.render("assetCategory/list",{
        activePage: "categories"
    });
});

module.exports = router;
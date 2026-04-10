const router = require("express").Router();
const controller = require("./asset.controller");
const validate = require("../../middlewares/validation.middleware");

const { createSchema, updateSchema } = require("./asset.validation");

router.post("/", validate(createSchema), controller.create);

router.post("/:id", validate(updateSchema), controller.update);

router.get("/", controller.list);

router.get("/view", (req, res) => {
  res.render("asset/list", {
    activePage: "assets"
  });
});

module.exports = router;
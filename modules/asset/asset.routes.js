const router = require("express").Router();
const controller = require("./asset.controller");
const upload = require("../../middlewares/upload.middleware");
const validate = require("../../middlewares/validation.middleware");

const { createSchema, updateSchema } = require("./asset.validation");

router.post(
  "/",
  upload.single("asset_file"),
  validate(createSchema),
  controller.create
);

// ⚠️ IMPORTANT: method override support
router.post(
  "/:id",
  upload.single("asset_file"),
  validate(updateSchema),
  controller.update
);

router.get("/", controller.list);

router.get("/view", (req, res) => {
  res.render("asset/list", { activePage: "assets" });
});

module.exports = router;
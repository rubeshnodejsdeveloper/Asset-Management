const router = require("express").Router();
const controller = require("./asset.controller");
const upload = require("../../middlewares/upload.middleware");
const validate = require("../../middlewares/validation.middleware");

const { createSchema } = require("./asset.validation");

router.post(
  "/",
  upload.single("asset_file"),
  validate(createSchema),
  controller.create
);

router.get("/", controller.list);

router.get("/view", (req, res) => {
    res.render("asset/list",{
        activePage: "assets"
    });
});

module.exports = router;
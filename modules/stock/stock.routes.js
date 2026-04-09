const router = require("express").Router();
const controller = require("./stock.controller");

router.get("/", controller.list);
router.get("/view", controller.view);

module.exports = router;
const router = require("express").Router();
const { Branch } = require("../../models");

router.get("/", async (req, res) => {
    const data = await Branch.findAll();
    res.json(data);
});

module.exports = router;
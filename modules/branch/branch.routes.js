const express = require('express');
const router = express.Router();
const { Branch } = require('../../models');

// EXISTING (DO NOT TOUCH)
router.get("/", async (req, res) => {
    const data = await Branch.findAll();
    res.json(data);
});


// NEW ROUTES (SAFE PREFIX)

router.get('/branch-management', (req, res) => {
    res.render('branch/index',{
        activePage: "branches"
    });
});

// CREATE
router.post('/branch-management', async (req, res) => {
    try {
        const branch = await Branch.create(req.body);
        res.json(branch);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET ONE
router.get('/branch-management/:id', async (req, res) => {
    try {
        const branch = await Branch.findByPk(req.params.id);
        res.json(branch);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// UPDATE
router.put('/branch-management/:id', async (req, res) => {
    try {
        const branch = await Branch.findByPk(req.params.id);

        if (!branch) {
            return res.status(404).json({ message: "Branch not found" });
        }

        await branch.update(req.body);

        res.json(branch);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
const service = require("./asset.service");

exports.create = async (req, res) => {
  try {
    const data = req.body;

    if (req.file) {
      data.asset_file = req.file.path;
    }

    const result = await service.create(data);
    res.json(result);

  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(400).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const data = req.body;

    if (req.file) {
      data.asset_file = req.file.path;
    }

    const result = await service.update(req.params.id, data);
    res.json(result);

  } catch (err) {
    console.error("UPDATE ERROR:", err);
    res.status(400).json({ message: err.message });
  }
};

// 🔥 FIXED LIST (IMPORTANT)
exports.list = async (req, res) => {
  try {
    const data = await service.getAll(req.query);
    res.json(data);
  } catch (err) {
    console.error("LIST ERROR:", err); // 👈 THIS WILL SHOW REAL ERROR
    res.status(500).json({
      message: "Failed to fetch assets",
      error: err.message
    });
  }
};
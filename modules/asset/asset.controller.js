const service = require("./asset.service");
const upload = require("../../middlewares/upload.middleware"); // ✅ ADD THIS
const multer = require("multer");

// =========================
// CREATE
// =========================
exports.create = (req, res) => {

  upload.single("asset_file")(req, res, async function (err) {

    try {

      // MULTER ERROR
      if (err instanceof multer.MulterError) {
        return res.status(400).json({
          message: err.code === "LIMIT_FILE_SIZE"
            ? "File size must be less than 3MB"
            : err.message
        });
      }

      // FILE TYPE ERROR
      if (err) {
        return res.status(400).json({ message: err.message });
      }

      const data = req.body;

      if (req.file) {
        data.asset_file = req.file.path;
      }

      const result = await service.create(data);
      res.json(result);

    } catch (error) {
      console.error("CREATE ERROR:", error);
      res.status(400).json({ message: error.message });
    }

  });
};

// =========================
// UPDATE
// =========================
exports.update = (req, res) => {

  upload.single("asset_file")(req, res, async function (err) {

    try {

      // MULTER ERROR
      if (err instanceof multer.MulterError) {
        return res.status(400).json({
          message: err.code === "LIMIT_FILE_SIZE"
            ? "File size must be less than 3MB"
            : err.message
        });
      }

      // FILE TYPE ERROR
      if (err) {
        return res.status(400).json({ message: err.message });
      }

      const data = req.body;

      if (req.file) {
        data.asset_file = req.file.path;
      }

      const result = await service.update(req.params.id, data);
      res.json(result);

    } catch (error) {
      console.error("UPDATE ERROR:", error);
      res.status(400).json({ message: error.message });
    }

  });
};

// =========================
// LIST
// =========================
exports.list = async (req, res) => {
  try {
    const data = await service.getAll(req.query);
    res.json(data);
  } catch (err) {
    console.error("LIST ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};
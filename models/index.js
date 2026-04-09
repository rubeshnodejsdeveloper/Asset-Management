const Sequelize = require("sequelize");
const config = require("../config/config")[process.env.NODE_ENV || "development"];

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config
);

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.Employee = require("../modules/employee/employee.model")(sequelize, Sequelize);
db.AssetCategory = require("../modules/assetCategory/assetCategory.model")(sequelize, Sequelize);
db.Asset = require("../modules/asset/asset.model")(sequelize, Sequelize);
db.Asset.belongsTo(db.AssetCategory, {
  foreignKey: "asset_category_id"
});
module.exports = db;
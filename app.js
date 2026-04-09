const express = require("express");
const app = express();
const errorHandler = require("./middlewares/error.middleware");

const path = require("path");

app.set("view engine", "jade");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes will come here
const employeeRoutes = require("./modules/employee/employee.routes");
const assetCategoryRoutes = require("./modules/assetCategory/assetCategory.routes");

app.use("/employees", employeeRoutes);
app.use("/asset-categories", assetCategoryRoutes);


app.use(errorHandler);

module.exports = app;
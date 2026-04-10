const express = require("express");
const app = express();
const errorHandler = require("./middlewares/error.middleware");

const path = require("path");

app.use('/uploads', require('express').static('uploads'));

app.set("view engine", "jade");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// redirect Root Endpoint
app.get('/', (req, res) => {
    res.redirect('/stock/view');
});

// routes will come here
const employeeRoutes = require("./modules/employee/employee.routes");
const assetCategoryRoutes = require("./modules/assetCategory/assetCategory.routes");
const assetRoutes = require("./modules/asset/asset.routes");
const stockRoutes = require("./modules/stock/stock.routes");
const branchRoutes = require("./modules/branch/branch.routes");
const assetTransactionRoutes = require('./modules/assetTransaction/assetTransaction.routes');




app.use("/employees", employeeRoutes);
app.use("/asset-categories", assetCategoryRoutes);
app.use("/assets", assetRoutes);
app.use("/stock", stockRoutes);
app.use("/branches", branchRoutes);
app.use('/asset-transaction', assetTransactionRoutes);



app.use(errorHandler);

module.exports = app;
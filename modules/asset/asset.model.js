module.exports = (sequelize, DataTypes) => {
    const Asset = sequelize.define("Asset", {
        asset_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        asset_category_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        serial_number: {
            type: DataTypes.STRING(100),
            unique: true,
            allowNull: false
        },
        make: DataTypes.STRING(50),
        model: DataTypes.STRING(50),
        purchase_date: DataTypes.DATE,
        purchase_price: DataTypes.DECIMAL(12, 2),
        status: {
            type: DataTypes.ENUM("in_stock", "issued", "scrap"),
            defaultValue: "in_stock"
        },
        branch_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        current_holder_id: {
            type: DataTypes.BIGINT,
            allowNull: true
        },
        asset_file: {
            type: DataTypes.STRING // multer file path
        }
    }, {
        tableName: "assets",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    });

    return Asset;
};
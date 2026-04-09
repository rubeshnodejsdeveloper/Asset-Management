module.exports = (sequelize, DataTypes) => {
    const AssetCategory = sequelize.define("AssetCategory", {
        category_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        category_name: {
            type: DataTypes.STRING(50),
            unique: true,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT
        }
    }, {
        tableName: "asset_categories",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    });

    return AssetCategory;
};
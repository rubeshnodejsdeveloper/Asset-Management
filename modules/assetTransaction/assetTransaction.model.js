module.exports = (sequelize, DataTypes) => {
    const AssetTransaction = sequelize.define("AssetTransaction", {

        transaction_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        asset_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        employee_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        transaction_type: {
            type: DataTypes.ENUM('issue','return','scrap','repair','upgrade'),
            allowNull: false
        },
        transaction_date: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        },
        reason: DataTypes.STRING,
        remarks: DataTypes.TEXT

    }, {
        tableName: 'asset_transaction',
        timestamps: false
    });

    return AssetTransaction;
};
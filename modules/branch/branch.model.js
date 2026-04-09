module.exports = (sequelize, DataTypes) => {
    const Branch = sequelize.define("Branch", {
        branch_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        branch_name: DataTypes.STRING,
        location: DataTypes.STRING
    }, {
        tableName: "branches",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    });

    return Branch;
};
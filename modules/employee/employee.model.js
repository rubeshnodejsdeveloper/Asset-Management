module.exports = (sequelize, DataTypes) => {
    const Employee = sequelize.define("Employee", {
        employee_id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        first_name: DataTypes.STRING,
        last_name: DataTypes.STRING,
        email: {
            type: DataTypes.STRING,
            unique: true
        },
        phone_number: DataTypes.STRING,
        designation: DataTypes.STRING,
        status: {
            type: DataTypes.ENUM("active", "inactive"),
            defaultValue: "active"
        },
        date_of_joining: DataTypes.DATE,
        date_of_leaving: DataTypes.DATE
    }, {
        tableName: "employees",   
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    });

    return Employee;
};
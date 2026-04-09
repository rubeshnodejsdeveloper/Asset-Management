'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('assets', {
      asset_id: {
        type: Sequelize.BIGINT,
        autoIncrement: true,
        primaryKey: true
      },
      asset_category_id: {
        type: Sequelize.BIGINT,
        allowNull: false
      },
      serial_number: {
        type: Sequelize.STRING(100),
        unique: true
      },
      make: Sequelize.STRING,
      model: Sequelize.STRING,
      purchase_date: Sequelize.DATE,
      purchase_price: Sequelize.DECIMAL(12,2),
      status: {
        type: Sequelize.ENUM('in_stock','issued','scrap'),
        defaultValue: 'in_stock'
      },
      current_holder_id: Sequelize.BIGINT,
      asset_file: Sequelize.STRING,
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      updated_at: Sequelize.DATE
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('assets');
  }
};
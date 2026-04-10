'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('asset_transaction', {
      transaction_id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true
      },
      asset_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: {
          model: 'assets', 
          key: 'asset_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      employee_id: {
        type: Sequelize.BIGINT,
        allowNull: false,
        references: {
          model: 'employees', 
          key: 'employee_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      transaction_type: {
        type: Sequelize.ENUM('issue','return','scrap','repair','upgrade'),
        allowNull: false
      },
      transaction_date: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      reason: Sequelize.STRING,
      remarks: Sequelize.TEXT,
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('asset_transaction');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_asset_transaction_transaction_type";');
  }
};
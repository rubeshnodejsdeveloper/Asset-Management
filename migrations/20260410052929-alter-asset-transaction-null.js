'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.changeColumn('asset_transaction', 'employee_id', {
      type: Sequelize.BIGINT,
      allowNull: true 
    });

    await queryInterface.changeColumn('asset_transaction', 'transaction_type', {
      type: Sequelize.STRING,
      allowNull: false
    });

  },

  async down(queryInterface, Sequelize) {

    await queryInterface.changeColumn('asset_transaction', 'employee_id', {
      type: Sequelize.BIGINT,
      allowNull: false
    });

  }
};
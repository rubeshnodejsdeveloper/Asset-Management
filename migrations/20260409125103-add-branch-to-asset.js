'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('assets', 'branch_id', {
      type: Sequelize.BIGINT
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('assets', 'branch_id');
  }
};
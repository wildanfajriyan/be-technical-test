'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('loans', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      member_code: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: 'members',
          key: 'code',
        },
        onDelete: 'CASCADE',
      },

      book_code: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: 'books',
          key: 'code',
        },
        onDelete: 'CASCADE',
      },

      loan_date: {
        type: Sequelize.DATE,
        allowNull: false,
      },

      return_date: {
        type: Sequelize.DATE,
        allowNull: true,
      },

      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },

      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('loans');
  },
};

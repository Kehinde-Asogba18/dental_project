'use strict';

const { DataTypes } = require('sequelize');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Appointments', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      appointment_id: {
        type: Sequelize.STRING
      },
      patient_id: {
        type: Sequelize.STRING
      },
      dentist_id: {
        type: Sequelize.STRING
      },
      receptionist_id: {
        type: Sequelize.STRING
      },
      appointment_date: {
        type: Sequelize.DATE
      },
      time: {
        type: Sequelize.STRING
      },
      status: {
        type: DataTypes.ENUM("pending", "completed", "canceled", "confirmed"),
        defaultValue: "pending"
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Appointments');
  }
};
'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Appointment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Appointment.init({
    appointment_id: DataTypes.STRING,
    patient_id: DataTypes.STRING,
    dentist_id: DataTypes.STRING,
    receptionist_id: DataTypes.STRING,
    appointment_date: DataTypes.DATE,
    time: DataTypes.STRING,
    status: DataTypes.ENUM("pending", "completed", "canceled", "confirmed")
  }, {
    sequelize,
    modelName: 'Appointment',
  });
  return Appointment;
};
'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class MedicalHistory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  MedicalHistory.init({
    medicalHistory_id: DataTypes.STRING,
    patient_id: DataTypes.STRING,
    appointment_id: DataTypes.STRING,
    diagnosis: DataTypes.STRING,
    notes: DataTypes.TEXT,
    treatment_summary: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'MedicalHistory',
  });
  return MedicalHistory;
};
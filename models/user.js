'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  User.init({
    user_id: DataTypes.STRING,
    fullname: DataTypes.STRING,
    email: DataTypes.STRING,
    phone: DataTypes.STRING,
    passwordhash: DataTypes.STRING,
    passwordsalt: DataTypes.STRING,
    role: DataTypes.ENUM("admin", "dentist", "receptionist", "patient")
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};
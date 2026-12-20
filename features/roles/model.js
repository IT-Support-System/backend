const { DataTypes } = require('sequelize');
const sequelize = require('../../database');

module.exports = sequelize.define('Role', {
  role_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  role_name: { type: DataTypes.STRING(100), allowNull: false },
}, { tableName: 'roles', timestamps: false });

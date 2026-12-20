const { DataTypes } = require('sequelize'); const sequelize = require('../../database');
module.exports = sequelize.define('User', {
  user_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  full_name: { type: DataTypes.STRING(150), allowNull: false }, email: { type: DataTypes.STRING(100), allowNull: false }, password: { type: DataTypes.STRING(100), allowNull: false },
  phone: { type: DataTypes.STRING(15) }, role_id: { type: DataTypes.INTEGER }, account_status: { type: DataTypes.STRING(50) },
  created_at: { type: DataTypes.DATE },
}, { tableName: 'users', timestamps: false });

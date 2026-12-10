const DataTypes = require('sequelize');
const sequelize = require('../../database');

const User =  sequelize.define('User',{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    full_name:{
        type: DataTypes.STRING,
        allowNULL: false
    },
    username: {
        type: DataTypes.STRING,
        allowNULL: false
    },
    email:{
        type: DataTypes.STRING,
        allowNULL: false,
        unique: true
    },
    phone: {
        type: DataTypes.STRING,
        allowNULL: false
    },
    password:{
        type: DataTypes.STRING,
        allowNULL: false
    },
    role_id: {
        type: DataTypes.INTEGER,
        allowNULL: false
    }
    },{
    createdAt: 'Created_At',
    updatedAt: 'Updated_At'
});

module.exports = User;
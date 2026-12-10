const DataTypes = require('sequelize');
const sequelize = require('../../database');

const Role = sequelize.define('Role', {
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNULL: false
    }
    
}, {
        createdAt: 'Created_At',
        updatedAt: 'Updated_At'
});

module.exports = Role;
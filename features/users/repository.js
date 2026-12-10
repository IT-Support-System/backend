const User = require('./model');

const getAllUsers = () => {
    return User.findAll({
        attributes: {
            exclude: ['password']
        }
    });
};

const getUserByName = (name) => {
    return User.findOne({
        where: {
            name: name
        }
    });
};

const getUserById = (id) => {
    return User.findByPk(id, {
        attributes: {
            exclude: ['password']
        }
    });
};

const getUserByEmail = (email) =>{
    return User.findOne({
        where: {
            email: email
        }
    });
};

const getUserByRole = (role) =>{
    return User.findAll({
        where: {
            role: role
        }
    });
};

const createUser = (data) => {
    return User.createUser(data);
};

const updateUser = (id, data) => {
    return User.updateUser(data, {
        where: {
            id: id
        }
    });
};

const deleteUser = (id) => {
    return User.destroy({
        where: {
            id: id
        }
    });
};

module.exports = {
    getAllUsers, getUserByName, getUserById, getUserByEmail, getUserByRole, createUser, updateUser, deleteUser
};
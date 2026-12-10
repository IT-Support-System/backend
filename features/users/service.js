const usersRepository = require ('./repository');

const getAllUsers = () => {
    return usersRepository.getAllUsers();
};

const getUsersByName = (name) => {
    return usersRepository.getUserByName(name);
};

const getUsersById = (id) => {
    return usersRepository.getUserById(id);
};

const getUsersByEmail = (email) =>{
    return usersRepository.getUserByEmail(email);
};

const createUser = (data) =>{
    return usersRepository.createUser(data);
};

const updateUser = (id, data) => {
    return usersRepository.updateUser(id, data);
};

const deleteUser = (id) => {
    return usersRepository.deleteUser(id);
};

module.exports = {
    getAllUsers, getUsersByName, getUsersById, getUsersByEmail, createUser, updateUser, deleteUser
};
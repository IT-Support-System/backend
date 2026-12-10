const rolesRepository = require('./repository');

const getAllRoles = () => {
    return rolesRepository.getAllRoles();
};

const getRoleByName = (name) =>{
    return rolesRepository.getRoleByName(name);
};

const getRoleById =(id) =>{
    return rolesRepository.getRoleById(id);
};

const createRole = (data) => {
    return rolesRepository.createRole(data);
};

const updateRole = (id, data) => {
    return rolesRepository.updateRole(id, data);
};

const deleteRole = (id) => {
    return rolesRepository.deleteRole(id);
};

module.exports = {
    getAllRoles, getRoleByName, getRoleById, createRole, updateRole, deleteRole
};
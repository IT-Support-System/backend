const Role = require('./model');

const getAllRoles = () => {
    return Role.findAll();
};

const getRoleByName = (name) => {
    return Role.findOne({
        where: {
            name: name
        }
    });
};

const getRoleById = (id) => {
    return Role.findByPk(id);
};

const createRole = (data) => {
    return Role.create(data);
};

const updateRole = (id, data) => {
    return Role.update(data, {
        where: {
            id: id
        }
    });
};

const deleteRole = (id) => {
    return Role.destroy({
        where:{
            id: id
        }
    });
};

module.exports ={
    getAllRoles, getRoleByName, getRoleById, createRole, updateRole, deleteRole
};
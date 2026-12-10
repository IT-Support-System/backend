const rolesService = require('./service');

const getAllRoles = async (req, res) => {
    try {
        const roles = await rolesService.getAllRoles();
        res.status(200).json(roles);
    } catch (error) {
        console.log('ERROR:', error.message);

        res.status(500).json({
            error: error.message
        });
    }
};

const getbyname = async (req, res) => {
    try {
        const role = await rolesService.getRoleByName(req.query.name);
        if (!role) {
            return res.status(404).json({ error: 'Role not found' });
        }
        res.status(200).json(role);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch role' });
    }
};

const getbyid = async (req, res) => {
    try {
        const role = await rolesService.getRoleById(req.params.id);
        if (!role) {
            return res.status(404).json({ error: 'Role not found' });
        }
        res.status(200).json(role);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch role' });
    }
};

const createRole = async (req, res) => {
    try {
        const newRole = await rolesService.createRole(req.body);
        res.status(201).json(newRole);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to create role' });
    }
};

const updateRole = async (req, res) => {
    try {
        const updatedRole = await rolesService.updateRole(
            req.query.id,
            req.body
        );
        if (result[0] === 0){
            return res.status(404).json({ 
                message: 'Role not found'
             });
        }
        res.status(200).json({ message: 'Role updated successfully' });
    } 
    catch (error) {
        console.log(error, 'ERROR');
        res.status(500).json({ error: 'Failed to update role' });
    }
};

const deleteRole = async (req, res) => {
    try {
        const result = await rolesService.deleteRole(req.query.id);

        if (result === 0) {
            return res.status(404).json({ message: 'Role not found' });
        }

        res.status(200).json({ message: 'Role deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllRoles, getbyname, getbyid, createRole, updateRole, deleteRole
};

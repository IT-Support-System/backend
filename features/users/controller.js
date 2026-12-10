const usersService = require('./service');

const getAllUsers = async (req, res) => {
    try {
        const users = await usersService.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        console.log('GET USERS ERROR:', error);
        res.status(500).json({
            error: error.message
        });
    }
};

const getUserByName = async (req, res) => {
    try {
        const user = await usersService.getUserByName(req.query.name);  
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const user = await usersService.getUserById(req.query.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUserByEmail = async (req, res) => {
    try {
        const user = await usersService.getUserByEmail(req.query.email);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({
            id: user.id,
            name: user.name,
            email: user.email
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUserByRole = async (req, res) => {
    try {
        const users = await usersService.getUserByRole(req.query.role); 
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createUser = async (req, res) => {
    try {
        const user = await usersService.createUser(req.body);

        res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const result = await usersService.updateUser(
            req.query.id,
            req.body
        );

        if (result[0] === 0) {
            return res.status(404).json({
                message: 'User not found or no changes made'
            });
        }
        res.status(200).json({ message: 'User updated successfully' });
    } 
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const result = await usersService.deleteUser(req.query.id);

        if (result === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } 
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllUsers, getUserByName, getUserById, getUserByEmail, getUserByRole, createUser, updateUser, deleteUser
};
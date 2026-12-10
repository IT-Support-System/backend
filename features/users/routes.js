const express = require('express');

const router = express.Router();
const usersController = require('./controller');


router.get('/', usersController.getAllUsers);

router.get('/name', usersController.getUserByName);

router.get('/email', usersController.getUserByEmail);

router.get('/id', usersController.getUserById);

router.get('/role', usersController.getUserByRole);

router.post('/', usersController.createUser);

router.put('/id', usersController.updateUser);

router.delete('/id', usersController.deleteUser);

module.exports = router;
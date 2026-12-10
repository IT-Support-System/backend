const express = require('express');

const router = express.Router();
const rolesController = require('./controller');


router.get('/', rolesController.getAllRoles);

router.get('/name', rolesController.getbyname);

router.get('/id', rolesController.getbyid);

router.post('/', rolesController.createRole);

router.put('/id', rolesController.updateRole);

router.delete('/id', rolesController.deleteRole);

module.exports = router;
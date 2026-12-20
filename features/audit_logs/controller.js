const { makeController } = require('../crud'); module.exports = makeController(require('./service'), 'Audit log');

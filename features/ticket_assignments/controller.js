const { makeController } = require('../crud'); module.exports = makeController(require('./service'), 'Ticket assignment');

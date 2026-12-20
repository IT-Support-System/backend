const { makeFeature } = require('../crud'); const Role = require('../roles/model');
module.exports = makeFeature(require('./model'), 'user_id', { required: ['full_name', 'email', 'password'], foreignKeys: [['role_id', Role, 'role_id']], password: true }).service;

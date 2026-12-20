const { makeFeature } = require('../crud'); const Model = require('./model');
module.exports = makeFeature(Model, 'role_id', { required: ['role_name'] }).repository;

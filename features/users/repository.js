const { makeFeature } = require('../crud'); module.exports = makeFeature(require('./model'), 'user_id', { required: ['email', 'password'], password: true }).repository;

const { makeFeature } = require('../crud'); const User = require('../users/model');
module.exports = makeFeature(require('./model'), 'log_id', { required: ['action'], foreignKeys: [['user_id', User, 'user_id']] }).service;

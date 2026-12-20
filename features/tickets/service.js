const { makeFeature } = require('../crud'); const User = require('../users/model'); const Category = require('../categories/model');
module.exports = makeFeature(require('./model'), 'ticket_id', { required: ['title'], foreignKeys: [['client_id', User, 'user_id'], ['engineer_id', User, 'user_id'], ['category_id', Category, 'category_id']] }).service;

const { makeFeature } = require('../crud'); const User = require('../users/model'); const Ticket = require('../tickets/model');
module.exports = makeFeature(require('./model'), 'notification_id', { required: ['message'], foreignKeys: [['user_id', User, 'user_id'], ['ticket_id', Ticket, 'ticket_id']] }).service;

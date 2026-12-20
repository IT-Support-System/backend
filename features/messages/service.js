const { makeFeature } = require('../crud'); const User = require('../users/model'); const Ticket = require('../tickets/model');
module.exports = makeFeature(require('./model'), 'message_id', { required: ['message_content'], foreignKeys: [['ticket_id', Ticket, 'ticket_id'], ['sender_id', User, 'user_id']] }).service;

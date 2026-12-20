const { makeFeature } = require('../crud'); const User = require('../users/model'); const Ticket = require('../tickets/model');
module.exports = makeFeature(require('./model'), 'history_id', { required: ['new_status'], foreignKeys: [['ticket_id', Ticket, 'ticket_id'], ['changed_by', User, 'user_id']] }).service;

const { makeFeature } = require('../crud'); const User = require('../users/model'); const Ticket = require('../tickets/model');
module.exports = makeFeature(require('./model'), 'assignment_id', { required: ['engineer_id', 'assigned_by'], foreignKeys: [['ticket_id', Ticket, 'ticket_id'], ['engineer_id', User, 'user_id'], ['assigned_by', User, 'user_id']] }).service;

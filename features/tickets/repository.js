const { makeFeature } = require('../crud'); module.exports = makeFeature(require('./model'), 'ticket_id').repository;

const { makeFeature } = require('../crud'); module.exports = makeFeature(require('./model'), 'message_id').repository;

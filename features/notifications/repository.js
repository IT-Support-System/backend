const { makeFeature } = require('../crud'); module.exports = makeFeature(require('./model'), 'notification_id').repository;

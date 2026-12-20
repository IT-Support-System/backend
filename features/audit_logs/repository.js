const { makeFeature } = require('../crud'); module.exports = makeFeature(require('./model'), 'log_id').repository;

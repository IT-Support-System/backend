const { makeFeature } = require('../crud'); module.exports = makeFeature(require('./model'), 'history_id').repository;

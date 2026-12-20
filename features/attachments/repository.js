const { makeFeature } = require('../crud'); module.exports = makeFeature(require('./model'), 'attachment_id').repository;

const { makeFeature } = require('../crud'); module.exports = makeFeature(require('./model'), 'category_id').repository;

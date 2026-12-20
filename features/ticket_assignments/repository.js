const { makeFeature } = require('../crud'); module.exports = makeFeature(require('./model'), 'assignment_id').repository;

const { scrypt, randomBytes } = require('node:crypto');
const { promisify } = require('node:util');
const scryptAsync = promisify(scrypt);

const publicAttrs = (model) => ({ exclude: model.rawAttributes.password ? ['password'] : [] });
const makeRepository = (model, key) => ({
  create: (data) => model.create(data),
  findAll: () => model.findAll({ attributes: publicAttrs(model) }),
  findById: (id) => model.findByPk(id, { attributes: publicAttrs(model) }),
  update: async (id, data) => { const row = await model.findByPk(id); if (!row) return null; await row.update(data); return row; },
  delete: async (id) => { const row = await model.findByPk(id); if (!row) return false; await row.destroy(); return true; },
});

function makeFeature(model, key, { required = [], foreignKeys = [], password = false } = {}) {
  const repository = makeRepository(model, key);
  const pickColumns = (data) => Object.fromEntries(Object.entries(data).filter(([field]) => model.rawAttributes[field] && field !== key));
  const validate = async (data, partial = false) => {
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw Object.assign(new Error('Request body must be an object'), { status: 400 });
    if (!partial) for (const field of required) if (data[field] === undefined || data[field] === null || data[field] === '') throw Object.assign(new Error(`${field} is required`), { status: 400 });
    for (const [field, target, targetKey] of foreignKeys) if (data[field] !== undefined && data[field] !== null) {
      if (!Number.isInteger(Number(data[field])) || !(await target.findByPk(data[field], { attributes: [targetKey] }))) throw Object.assign(new Error(`${field} references a record that does not exist`), { status: 400 });
    }
    if (password && data.password) {
      if (typeof data.password !== 'string' || data.password.length < 8 || data.password.length > 72) throw Object.assign(new Error('password must be a string between 8 and 72 characters'), { status: 400 });
      const salt = randomBytes(16).toString('hex');
      data.password = `scrypt$${salt}$${(await scryptAsync(data.password, salt, 24)).toString('hex')}`;
    }
  };
  return {
    repository,
    service: {
      findAll: () => repository.findAll(),
      findById: async (id) => { if (!/^\d+$/.test(String(id))) throw Object.assign(new Error('ID must be a positive integer'), { status: 400 }); return repository.findById(id); },
      create: async (data) => { data = pickColumns(data); await validate(data); return repository.create(data); },
      update: async (id, data) => { data = pickColumns(data); await validate(data, true); if (password && !data.password) delete data.password; return repository.update(id, data); },
      delete: (id) => repository.delete(id),
    },
  };
}

function makeController(service, label) {
  const safe = (value) => { if (value && typeof value.toJSON === 'function') value = value.toJSON(); if (Array.isArray(value)) return value.map(safe); if (value && typeof value === 'object') { const copy = { ...value }; delete copy.password; return copy; } return value; };
  const run = (fn, status = 200) => async (req, res) => { try { const result = await fn(req); if (result === null || result === false) return res.status(404).json({ message: `${label} not found` }); return res.status(status).json(safe(result)); } catch (error) { const code = error.status || (error.name === 'SequelizeValidationError' || error.name === 'SequelizeForeignKeyConstraintError' ? 400 : 500); res.status(code).json({ message: code === 500 ? 'Internal server error' : error.message }); } };
  return {
    create: run((req) => service.create(req.body), 201),
    findAll: run(() => service.findAll()),
    findById: run((req) => service.findById(req.params.id)),
    update: run((req) => service.update(req.params.id, req.body)),
    delete: run((req) => service.delete(req.params.id)),
  };
}

function makeRoutes(controller) {
  const express = require('express'); const router = express.Router();
  router.get('/', controller.findAll); router.get('/:id', controller.findById);
  router.post('/', controller.create); router.put('/:id', controller.update); router.delete('/:id', controller.delete);
  return router;
}

module.exports = { makeFeature, makeController, makeRoutes };

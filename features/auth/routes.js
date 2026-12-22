const express = require('express');
const jwt = require('jsonwebtoken');
const Role = require('../roles/model');
const router = express.Router();
const controller = require('./controller');

const authenticate = (req, res, next) => {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token || !process.env.JWT_SECRET) return res.status(401).json({ success: false, message: 'Authentication required.' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET.trim());
    if (payload.token_type) throw new Error('Refresh token cannot authenticate requests');
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired access token.' });
  }
};

const requireAdmin = async (req, res, next) => {
  try {
    const role = await Role.findByPk(req.user.role_id);
    if (!role || !/admin/i.test(role.role_name)) return res.status(403).json({ success: false, message: 'Administrator access required.' });
    return next();
  } catch (error) {
    console.error('AUTHORIZATION ERROR:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

router.post('/register', controller.register);
router.post('/login', controller.login);
router.post('/accept-account/:userId', authenticate, requireAdmin, controller.acceptAccount);
router.post('/reject-account/:userId', authenticate, requireAdmin, controller.rejectAccount);
router.post('/forget-account', controller.forgotPassword);
router.post('/reset-account', controller.resetPassword);
router.post('/change-account', authenticate, controller.changePassword);
router.post('/logout', controller.logout);
router.post('/refresh-token', controller.refresh);

module.exports = router;

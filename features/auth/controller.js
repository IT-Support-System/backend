const service = require('./service');

const controller = {
  register: async (req, res) => {
    try {
      const user = await service.register(req.body);
      return res.status(201).json({ success: true, message: 'Account registered successfully. Waiting for admin approval.', data: user });
    } catch (error) { return respondError(res, error); }
  },
  login: async (req, res) => {
    try { return res.json({ success: true, data: await service.login(req.body) }); }
    catch (error) { return respondError(res, error); }
  },
  acceptAccount: async (req, res) => updateStatus(req, res, 'active', 'Account accepted successfully.'),
  rejectAccount: async (req, res) => updateStatus(req, res, 'rejected', 'Account rejected successfully.'),
  forgotPassword: async (req, res) => {
    try { return res.json({ success: true, ...await service.forgotPassword(req.body.email) }); }
    catch (error) { return respondError(res, error); }
  },
  resetPassword: async (req, res) => {
    try {
      await service.resetPassword(req.body.token, req.body.password);
      return res.json({ success: true, message: 'Password reset successfully.' });
    } catch (error) { return respondError(res, error); }
  },
  changePassword: async (req, res) => {
    try {
      await service.changePassword(req.user.user_id, req.body.currentPassword, req.body.newPassword);
      return res.json({ success: true, message: 'Password changed successfully.' });
    } catch (error) { return respondError(res, error); }
  },
  refresh: async (req, res) => {
    try { return res.json({ success: true, data: await service.refresh(req.body.refreshToken) }); }
    catch (error) { return respondError(res, error); }
  },
  logout: async (req, res) => {
    try {
      await service.logout(req.body.refreshToken);
      return res.json({ success: true, message: 'Logged out successfully.' });
    } catch (error) { return respondError(res, error); }
  }
};

async function updateStatus(req, res, status, message) {
  try {
    const user = await service.setAccountStatus(req.params.userId, status);
    return res.json({ success: true, message, data: user });
  } catch (error) { return respondError(res, error); }
}

function respondError(res, error) {
  if (!error.status) console.error('AUTH ERROR:', error);
  return res.status(error.status || 500).json({ success: false, message: error.status ? error.message : 'Internal server error' });
}

module.exports = controller;

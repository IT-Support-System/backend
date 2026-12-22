const repository = require('./repository');
const Role = require('../roles/model');
const crypto = require('node:crypto');
const { promisify } = require('node:util');
const jwt = require('jsonwebtoken');

const scryptAsync = promisify(crypto.scrypt);
const activeRefreshTokens = new Set();
const resetTokens = new Map();

const fail = (message, status = 400) => {
  throw Object.assign(new Error(message), { status });
};


const hashPassword = async (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = await scryptAsync(password, salt, 24);

  return `scrypt$${salt}$${hash.toString('hex')}`;
};


const verifyPassword = async (password, storedHash) => {
  if (typeof storedHash !== 'string') return false;

  const parts = storedHash.split('$');

  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;

  const originalHash = Buffer.from(parts[2], 'hex');

  if (!originalHash.length) return false;

  const candidate = await scryptAsync(
    password,
    parts[1],
    originalHash.length
  );

  return (
    originalHash.length === candidate.length &&
    crypto.timingSafeEqual(originalHash, candidate)
  );
};


const jwtSecret = () => {
  if (!process.env.JWT_SECRET || !process.env.JWT_SECRET.trim()) {
    fail('JWT_SECRET must be configured', 500);
  }

  return process.env.JWT_SECRET.trim();
};


const safeUser = (user) => ({
  user_id: user.user_id,
  full_name: user.full_name,
  email: user.email,
  role_id: user.role_id,
  account_status: user.account_status
});

const service = {

  
  register: async (data) => {
    if (!data.full_name || !data.email || !data.password) {
      fail('Full name, email and password are required');
    }

    if (typeof data.email !== 'string') {
      fail('Invalid email');
    }

    const email = data.email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fail('Invalid email format');
    }

    if (await repository.findByEmail(email)) {
      fail('Email already registered', 409);
    }

    if (
      typeof data.password !== 'string' ||
      data.password.length < 8 ||
      data.password.length > 72
    ) {
      fail('Password must be between 8 and 72 characters');
    }

    const clientRole = await Role.findOne({
      where: { role_name: 'Client' }
    });

    if (!clientRole) {
      fail('Client role not found', 500);
    }

    const user = await repository.create({
      full_name: data.full_name.trim(),
      email,
      password: await hashPassword(data.password),
      phone: data.phone || null,
      role_id: clientRole.role_id,
      account_status: 'pending',
      created_at: new Date()
    });

    return safeUser(user);
  },

  
  login: async (data) => {
    if (
      typeof data.email !== 'string' ||
      typeof data.password !== 'string'
    ) {
      fail('Email and password are required');
    }

    const user = await repository.findByEmail(
      data.email.trim().toLowerCase()
    );

    if (!user) {
      fail('Invalid email or password', 401);
    }

    
    const isScrypt =
      typeof user.password === 'string' &&
      user.password.startsWith('scrypt$');

    const validPassword = isScrypt
      ? await verifyPassword(data.password, user.password)
      : data.password === user.password;

    if (!validPassword) {
      fail('Invalid email or password', 401);
    }

    if (!isScrypt) {
      await repository.update(user, {
        password: await hashPassword(data.password)
      });
    }

    if (String(user.account_status).toLowerCase() !== 'active') {
      fail('Your account is not active yet', 403);
    }

    const secret = jwtSecret();

    const payload = {
      user_id: user.user_id,
      role_id: user.role_id
    };

    const accessToken = jwt.sign(
      payload,
      secret,
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { ...payload, token_type: 'refresh' },
      secret,
      { expiresIn: '7d' }
    );

    activeRefreshTokens.add(refreshToken);

    return {
      user: safeUser(user),
      accessToken,
      refreshToken
    };
  },

  
  refresh: async (token) => {
    if (
      typeof token !== 'string' ||
      !activeRefreshTokens.has(token)
    ) {
      fail('Invalid refresh token', 401);
    }

    let decoded;

    try {
      decoded = jwt.verify(token, jwtSecret());
    } catch {
      activeRefreshTokens.delete(token);
      fail('Invalid or expired refresh token', 401);
    }

    if (decoded.token_type !== 'refresh') {
      fail('Invalid refresh token', 401);
    }

    const user = await repository.findById(decoded.user_id);

    if (!user || String(user.account_status).toLowerCase() !== 'active') {
      activeRefreshTokens.delete(token);
      fail('Account is not active', 403);
    }

    const payload = {
      user_id: user.user_id,
      role_id: user.role_id
    };

    const accessToken = jwt.sign(
      payload,
      jwtSecret(),
      { expiresIn: '15m' }
    );

    const refreshToken = jwt.sign(
      { ...payload, token_type: 'refresh' },
      jwtSecret(),
      { expiresIn: '7d' }
    );

    activeRefreshTokens.delete(token);
    activeRefreshTokens.add(refreshToken);

    return {
      accessToken,
      refreshToken
    };
  },

  
  logout: async (token) => {
    if (token) {
      activeRefreshTokens.delete(token);
    }
  },

  
  setAccountStatus: async (id, status) => {
    const user = await repository.findById(id);

    if (!user) {
      fail('Account not found', 404);
    }

    await repository.update(user, {
      account_status: status
    });

    if (status !== 'active') {
      for (const token of activeRefreshTokens) {
        if (jwt.decode(token)?.user_id === user.user_id) {
          activeRefreshTokens.delete(token);
        }
      }
    }

    return safeUser({
      ...user.get({ plain: true }),
      account_status: status
    });
  },

  
  forgotPassword: async (email) => {
    if (typeof email !== 'string' || !email.trim()) {
      fail('Email is required');
    }

    const user = await repository.findByEmail(
      email.trim().toLowerCase()
    );

    let resetToken;

    if (user) {
      resetToken = crypto.randomBytes(32).toString('hex');

      resetTokens.set(
        crypto.createHash('sha256')
          .update(resetToken)
          .digest('hex'),
        {
          userId: user.user_id,
          expiresAt: Date.now() + 15 * 60 * 1000
        }
      );
    }

    return {
      message: 'If the account exists, password reset instructions will be sent.',
      ...(process.env.NODE_ENV !== 'production' && resetToken
        ? { resetToken }
        : {})
    };
  },

  
  resetPassword: async (token, password) => {
    if (
      typeof token !== 'string' ||
      typeof password !== 'string'
    ) {
      fail('Reset token and new password are required');
    }

    if (password.length < 8 || password.length > 72) {
      fail('Password must be between 8 and 72 characters');
    }

    const key = crypto.createHash('sha256')
      .update(token)
      .digest('hex');

    const record = resetTokens.get(key);

    if (!record || record.expiresAt < Date.now()) {
      resetTokens.delete(key);
      fail('Invalid or expired reset token', 400);
    }

    const user = await repository.findById(record.userId);

    if (!user) {
      fail('Account not found', 404);
    }

    await repository.update(user, {
      password: await hashPassword(password)
    });

    resetTokens.delete(key);
  },

  
  changePassword: async (userId, currentPassword, newPassword) => {
    if (
      typeof currentPassword !== 'string' ||
      typeof newPassword !== 'string'
    ) {
      fail('Current password and new password are required');
    }

    if (newPassword.length < 8 || newPassword.length > 72) {
      fail('New password must be between 8 and 72 characters');
    }

    const user = await repository.findById(userId);

    if (
      !user ||
      !(await verifyPassword(currentPassword, user.password))
    ) {
      fail('Current password is incorrect', 401);
    }

    await repository.update(user, {
      password: await hashPassword(newPassword)
    });
  }

};

module.exports = service;

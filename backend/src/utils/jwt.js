const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { env } = require('../config/env');

function signAccessToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: 'admin', type: 'access' },
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRES }
  );
}

function signRefreshToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, role: 'admin', type: 'refresh' },
    env.JWT_REFRESH_SECRET,
    { expiresIn: env.JWT_REFRESH_EXPIRES }
  );
}

function verifyAccessToken(token) {
  const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
  if (decoded.type !== 'access' || decoded.role !== 'admin') {
    throw new Error('Invalid access token');
  }
  return decoded;
}

function verifyRefreshToken(token) {
  const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET);
  if (decoded.type !== 'refresh' || decoded.role !== 'admin') {
    throw new Error('Invalid refresh token');
  }
  return decoded;
}

function hashIp(ip) {
  if (!ip) return '';
  return crypto.createHash('sha256').update(`${ip}:${env.IP_HASH_SALT}`).digest('hex').slice(0, 16);
}

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  hashIp,
};

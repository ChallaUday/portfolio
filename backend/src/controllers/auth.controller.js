const bcrypt = require('bcryptjs');
const { z } = require('zod');
const { prisma } = require('../config/db');
const { isProd } = require('../config/env');
const { ACCESS_COOKIE, REFRESH_COOKIE } = require('../middleware/auth');
const { AppError } = require('../middleware/errorHandler');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt');

const loginSchema = z.object({
  email: z.string().email().trim().toLowerCase(),
  password: z.string().min(1, 'Password is required'),
});

const cookieBase = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? 'none' : 'lax',
  path: '/',
};

function setAuthCookies(res, user) {
  res.cookie(ACCESS_COOKIE, signAccessToken(user), {
    ...cookieBase,
    maxAge: 30 * 60 * 1000,
  });
  res.cookie(REFRESH_COOKIE, signRefreshToken(user), {
    ...cookieBase,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

async function login(req, res) {
  const { email, password } = req.body;
  const admin = await prisma.adminUser.findUnique({ where: { email } });

  if (!admin) throw new AppError('Invalid email or password', 401);

  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) throw new AppError('Invalid email or password', 401);

  await prisma.adminUser.update({
    where: { id: admin.id },
    data: { lastLoginAt: new Date() },
  });

  setAuthCookies(res, { id: admin.id, email: admin.email });
  res.json({
    user: { id: admin.id, email: admin.email, name: admin.name, lastLoginAt: admin.lastLoginAt },
  });
}

async function refresh(req, res) {
  const token = req.cookies?.[REFRESH_COOKIE];
  if (!token) throw new AppError('Refresh token missing', 401);

  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    res.clearCookie(ACCESS_COOKIE, cookieBase);
    res.clearCookie(REFRESH_COOKIE, cookieBase);
    throw new AppError('Session expired, please log in again', 401);
  }

  const admin = await prisma.adminUser.findUnique({
    where: { id: payload.sub },
    select: { id: true, email: true, name: true },
  });
  if (!admin) throw new AppError('Account not found', 401);

  setAuthCookies(res, { id: admin.id, email: admin.email });
  res.json({ user: admin });
}

async function logout(_req, res) {
  res.clearCookie(ACCESS_COOKIE, cookieBase);
  res.clearCookie(REFRESH_COOKIE, cookieBase);
  res.json({ message: 'Logged out successfully' });
}

async function me(req, res) {
  const admin = await prisma.adminUser.findUnique({
    where: { id: req.admin.id },
    select: { id: true, email: true, name: true, lastLoginAt: true },
  });
  if (!admin) throw new AppError('Account not found', 404);
  res.json({ user: admin });
}

module.exports = { loginSchema, login, refresh, logout, me };

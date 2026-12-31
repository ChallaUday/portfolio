const { verifyAccessToken } = require('../utils/jwt');

const ACCESS_COOKIE = 'portfolio_access';
const REFRESH_COOKIE = 'portfolio_refresh';

function requireAdmin(req, res, next) {
  const token =
    req.cookies?.[ACCESS_COOKIE] ||
    (req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.slice(7)
      : undefined);

  if (!token) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  try {
    const payload = verifyAccessToken(token);
    req.admin = { id: payload.sub, email: payload.email };
    next();
  } catch {
    res.status(401).json({ error: 'Session expired or invalid token' });
  }
}

module.exports = { ACCESS_COOKIE, REFRESH_COOKIE, requireAdmin };

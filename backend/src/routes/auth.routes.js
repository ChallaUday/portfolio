const { Router } = require('express');
const { login, loginSchema, logout, me, refresh } = require('../controllers/auth.controller');
const { requireAdmin } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');
const { authLimiter } = require('../middleware/rateLimiter');
const { validateBody } = require('../middleware/validate');

const router = Router();

router.post('/login', authLimiter, validateBody(loginSchema), asyncHandler(login));
router.post('/refresh', authLimiter, asyncHandler(refresh));
router.post('/logout', asyncHandler(logout));
router.get('/me', requireAdmin, asyncHandler(me));

module.exports = router;

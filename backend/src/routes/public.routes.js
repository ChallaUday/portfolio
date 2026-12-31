const { Router } = require('express');
const {
  contactSchema,
  getBlogBySlug,
  getGitHubActivity,
  getPortfolio,
  getProjectBySlug,
  submitContact,
  trackEvent,
  trackSchema,
} = require('../controllers/public.controller');
const { asyncHandler } = require('../middleware/errorHandler');
const { contactLimiter } = require('../middleware/rateLimiter');
const { validateBody } = require('../middleware/validate');

const router = Router();

router.get('/portfolio', asyncHandler(getPortfolio));
router.get('/projects/:slug', asyncHandler(getProjectBySlug));
router.get('/blog/:slug', asyncHandler(getBlogBySlug));
router.get('/github', asyncHandler(getGitHubActivity));
router.post('/contact', contactLimiter, validateBody(contactSchema), asyncHandler(submitContact));
router.post('/track', validateBody(trackSchema), asyncHandler(trackEvent));

module.exports = router;

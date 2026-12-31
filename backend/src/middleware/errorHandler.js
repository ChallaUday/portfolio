const { ZodError } = require('zod');
const { isProd } = require('../config/env');

class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

function notFoundHandler(req, res) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Validation failed',
      details: err.flatten().fieldErrors,
    });
    return;
  }

  if (err && typeof err === 'object' && 'code' in err) {
    if (err.code === 'P2002') {
      res.status(409).json({ error: 'A record with this unique value already exists.' });
      return;
    }
    if (err.code === 'P2025') {
      res.status(404).json({ error: 'Record not found.' });
      return;
    }
    if (err.code === 'LIMIT_FILE_SIZE') {
      res.status(413).json({ error: 'Uploaded file is too large (max 10MB).' });
      return;
    }
  }

  console.error('Unhandled error:', err);
  res.status(500).json({
    error: isProd ? 'Internal server error' : err instanceof Error ? err.message : 'Server error',
  });
}

module.exports = { AppError, asyncHandler, notFoundHandler, errorHandler };

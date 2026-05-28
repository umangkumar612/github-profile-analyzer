const rateLimit = require('express-rate-limit');

module.exports = function applyRateLimit() {
  return rateLimit({
    windowMs: Number.parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? '900000', 10),
    limit: Number.parseInt(process.env.RATE_LIMIT_MAX ?? '30', 10),
    standardHeaders: true,
    legacyHeaders: false,
    message: { message: 'Too many requests. Please try again later.' },
  });
};


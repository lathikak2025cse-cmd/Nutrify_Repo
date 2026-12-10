const { rateLimit } = require('express-rate-limit');

const createAuthLimiter = () =>
  rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutes
    limit: 20,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { message: 'Too many requests. Please wait 5 minutes before trying again.' },
  });

const loginLimiter = createAuthLimiter();
const registerLimiter = createAuthLimiter();

module.exports = { loginLimiter, registerLimiter };

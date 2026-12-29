const jwt = require('jsonwebtoken');

const SECRET      = process.env.JWT_SECRET;
const EXPIRES_IN  = process.env.JWT_EXPIRES_IN || '7d';

if (!SECRET) {
  throw new Error('[JWT] JWT_SECRET must be defined in environment variables.');
}

/**
 * Sign a payload and return a JWT string.
 * @param {object} payload – data to encode (keep it small; no sensitive fields)
 * @returns {string}
 */
function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN, algorithm: 'HS256' });
}

/**
 * Verify a JWT and return the decoded payload.
 * Throws JsonWebTokenError / TokenExpiredError on invalid input.
 * @param {string} token
 * @returns {object}
 */
function verifyToken(token) {
  return jwt.verify(token, SECRET, { algorithms: ['HS256'] });
}

module.exports = { signToken, verifyToken };

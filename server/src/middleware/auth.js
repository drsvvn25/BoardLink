const { verifyToken } = require('../utils/jwt');

/**
 * Protect a route: requires a valid Bearer JWT in the Authorization header.
 * Attaches the decoded payload to req.user.
 */
function protect(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'No token provided.' });
  }

  const token = header.split(' ')[1];

  try {
    req.user = verifyToken(token);
    return next();
  } catch (err) {
    const message =
      err.name === 'TokenExpiredError' ? 'Token expired.' : 'Invalid token.';
    return res.status(401).json({ success: false, message });
  }
}

/**
 * Restrict access to specific roles.
 * Usage: router.get('/admin', protect, requireRole('admin'), handler)
 * @param  {...string} roles
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ success: false, message: 'Insufficient permissions.' });
    }
    return next();
  };
}

module.exports = { protect, requireRole };

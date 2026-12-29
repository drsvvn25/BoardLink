const express = require('express');
const { body } = require('express-validator');
const { authLimiter } = require('../middleware/rateLimiter');
const { register, login, me } = require('../controllers/auth.controller');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const registerRules = [
  body('name').trim().notEmpty().withMessage('Name is required.'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required.'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters.'),
];

const loginRules = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required.'),
  body('password').notEmpty().withMessage('Password is required.'),
];

// ── POST /api/auth/register ───────────────────────────────────────────────────
router.post('/register', authLimiter, registerRules, register);

// ── POST /api/auth/login ──────────────────────────────────────────────────────
router.post('/login', authLimiter, loginRules, login);

// ── GET /api/auth/me ──────────────────────────────────────────────────────────
router.get('/me', protect, me);

module.exports = router;

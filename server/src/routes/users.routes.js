const express = require('express');
const { protect, requireRole } = require('../middleware/auth');
const User = require('../models/User.model');

const router = express.Router();

// ── GET /api/users ────────────────────────────────────────────────────────────
// Admin only – list all users
router.get('/', protect, requireRole('admin'), async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
});

// ── GET /api/users/:id ────────────────────────────────────────────────────────
// Admin only – get a user by ID
router.get('/:id', protect, requireRole('admin'), async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
});

// ── PUT /api/users/:id ────────────────────────────────────────────────────────
// Admin only – update a user (role changes, deactivation, etc.)
router.put('/:id', protect, requireRole('admin'), async (req, res, next) => {
  try {
    const { role, isActive } = req.body;
    const update = {};
    if (role) update.role = role;
    if (isActive !== undefined) update.isActive = isActive;

    const user = await User.findByIdAndUpdate(req.params.id, update, {
      new: true,
    }).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({ success: true, data: user, message: 'User updated.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

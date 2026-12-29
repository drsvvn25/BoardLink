const express = require('express');
const { protect, requireRole } = require('../middleware/auth');
const Reservation = require('../models/Reservation.model');

const router = express.Router();

// ── GET /api/reservations ─────────────────────────────────────────────────────
// Customer – list own reservations; Admin – list all
router.get('/', protect, async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user.id };
    const reservations = await Reservation.find(filter)
      .populate('user', 'name email')
      .populate('board', 'name type icon')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: reservations });
  } catch (err) {
    next(err);
  }
});

// ── POST /api/reservations ────────────────────────────────────────────────────
// Customer – create a reservation
router.post('/', protect, async (req, res, next) => {
  try {
    const { board, startAt, endAt } = req.body;

    const reservation = await Reservation.create({
      user: req.user.id,
      board,
      startAt,
      endAt,
    });

    const populated = await Reservation.findById(reservation._id)
      .populate('user', 'name email')
      .populate('board', 'name type icon');

    res.status(201).json({ success: true, data: populated, message: 'Reservation created.' });
  } catch (err) {
    next(err);
  }
});

// ── DELETE /api/reservations/:id ─────────────────────────────────────────────
// Customer or Admin – cancel a reservation
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const filter = req.user.role === 'admin' ? { _id: req.params.id } : { _id: req.params.id, user: req.user.id };
    const reservation = await Reservation.findOneAndDelete(filter);
    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found.' });
    }
    res.json({ success: true, message: 'Reservation cancelled.' });
  } catch (err) {
    next(err);
  }
});

// ── GET /api/reservations/admin/all ──────────────────────────────────────────
// Admin only – view all reservations
router.get('/admin/all', protect, requireRole('admin'), async (req, res, next) => {
  try {
    const reservations = await Reservation.find()
      .populate('user', 'name email')
      .populate('board', 'name type icon')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: reservations });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

const express = require('express');
const { protect, requireRole } = require('../middleware/auth');
const Board = require('../models/Board.model');

const router = express.Router();

// ── GET /api/boards ───────────────────────────────────────────────────────────
// Public – list all available boards
router.get('/', async (req, res, next) => {
  try {
    const boards = await Board.find().sort({ createdAt: -1 });
    res.json({ success: true, data: boards });
  } catch (err) {
    next(err);
  }
});

// ── GET /api/boards/:id ───────────────────────────────────────────────────────
// Public – get a single board by ID
router.get('/:id', async (req, res, next) => {
  try {
    const board = await Board.findById(req.params.id);
    if (!board) {
      return res.status(404).json({ success: false, message: 'Board not found.' });
    }
    res.json({ success: true, data: board });
  } catch (err) {
    next(err);
  }
});

// ── POST /api/boards ──────────────────────────────────────────────────────────
// Admin only – register a new board
router.post('/', protect, requireRole('admin'), async (req, res, next) => {
  try {
    const board = await Board.create(req.body);
    res.status(201).json({ success: true, data: board, message: 'Board created.' });
  } catch (err) {
    next(err);
  }
});

// ── PUT /api/boards/:id ───────────────────────────────────────────────────────
// Admin only – update board details
router.put('/:id', protect, requireRole('admin'), async (req, res, next) => {
  try {
    const board = await Board.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!board) {
      return res.status(404).json({ success: false, message: 'Board not found.' });
    }
    res.json({ success: true, data: board, message: 'Board updated.' });
  } catch (err) {
    next(err);
  }
});

// ── DELETE /api/boards/:id ────────────────────────────────────────────────────
// Admin only – remove a board
router.delete('/:id', protect, requireRole('admin'), async (req, res, next) => {
  try {
    const board = await Board.findByIdAndDelete(req.params.id);
    if (!board) {
      return res.status(404).json({ success: false, message: 'Board not found.' });
    }
    res.json({ success: true, message: 'Board deleted.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

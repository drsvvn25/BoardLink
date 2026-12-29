const mongoose = require('mongoose');

const boardSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Board name is required.'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters.'],
    },
    type: {
      type: String,
      required: [true, 'Board type is required.'],
      enum: ['arduino', 'stm32', 'raspberry_pi', 'esp32', 'nordic', 'other'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters.'],
    },
    icon: {
      type: String,
      default: '🔌',
    },
    available: {
      type: Boolean,
      default: true,
    },
    specs: {
      cpu: String,
      ram: String,
      storage: String,
      connectivity: [String],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Board', boardSchema);

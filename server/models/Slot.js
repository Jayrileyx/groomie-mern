const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  groomer:   { type: mongoose.Schema.Types.ObjectId, ref: 'Groomer', required: true },
  date:      { type: String, required: true },
  time:      { type: String, required: true },
  available: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Slot', slotSchema);

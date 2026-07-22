const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  groomer: { type: mongoose.Schema.Types.ObjectId, ref: 'Groomer', required: true },
  slot:    { type: mongoose.Schema.Types.ObjectId, ref: 'Slot', required: true },
  date:    { type: String, required: true },
  time:    { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);

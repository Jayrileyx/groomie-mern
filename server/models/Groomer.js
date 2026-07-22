const mongoose = require('mongoose');

const groomerSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  city:    { type: String, required: true },
  address: { type: String },
  phone:   { type: String },
  rating:  { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Groomer', groomerSchema);

const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Appointment = require('../models/Appointment');
const Slot = require('../models/Slot');

// GET /api/appointments — get logged-in user's appointments
router.get('/', auth, async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user.id })
      .populate('groomer', 'name address phone')
      .sort({ date: 1, time: 1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/appointments — book an appointment
router.post('/', auth, async (req, res) => {
  const { groomerId, slotId } = req.body;
  try {
    const slot = await Slot.findOne({ _id: slotId, available: true });
    if (!slot) return res.status(400).json({ message: 'Slot unavailable' });

    const appointment = await Appointment.create({
      user: req.user.id,
      groomer: groomerId,
      slot: slotId,
      date: slot.date,
      time: slot.time,
    });

    slot.available = false;
    await slot.save();

    res.status(201).json(appointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/appointments/:id — cancel an appointment
router.delete('/:id', auth, async (req, res) => {
  try {
    const appointment = await Appointment.findOne({ _id: req.params.id, user: req.user.id });
    if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

    await Slot.findByIdAndUpdate(appointment.slot, { available: true });
    await appointment.deleteOne();

    res.json({ message: 'Appointment cancelled' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

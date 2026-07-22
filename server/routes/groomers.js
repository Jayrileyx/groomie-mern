const express = require('express');
const router = express.Router();
const Groomer = require('../models/Groomer');
const Slot = require('../models/Slot');

// GET /api/groomers/cities — list distinct cities
router.get('/cities', async (req, res) => {
  try {
    const cities = await Groomer.distinct('city');
    res.json(cities.sort());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/groomers?city=Houston — search by city
router.get('/', async (req, res) => {
  const { city } = req.query;
  try {
    const query = city ? { city: { $regex: new RegExp(`^${city}$`, 'i') } } : {};
    const groomers = await Groomer.find(query);
    res.json(groomers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/groomers/:id/slots — available slots for a groomer
router.get('/:id/slots', async (req, res) => {
  try {
    const slots = await Slot.find({ groomer: req.params.id, available: true }).sort({ date: 1, time: 1 });
    res.json(slots);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

const router = require('express').Router();
const Trip = require('../models/Trip');
const auth = require('../middleware/auth');

// Get all trips for logged-in user
router.get('/', auth, async (req, res) => {
  const trips = await Trip.find({ user: req.user }).sort({ createdAt: -1 });
  res.json(trips);
});

// Create trip
router.post('/', auth, async (req, res) => {
  try {
    const trip = await Trip.create({ ...req.body, user: req.user });
    res.json(trip);
  } catch (err) {
    res.status(500).json({ msg: 'Error creating trip' });
  }
});

// Delete trip
router.delete('/:id', auth, async (req, res) => {
  await Trip.findOneAndDelete({ _id: req.params.id, user: req.user });
  res.json({ msg: 'Trip deleted' });
});

module.exports = router;
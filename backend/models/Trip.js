const mongoose = require('mongoose');

const DestinationSchema = new mongoose.Schema({
  name: String,
  lat: Number,
  lng: Number,
});

const TripSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: String,
  destinations: [DestinationSchema],
  startDate: String,
  endDate: String,
}, { timestamps: true });

module.exports = mongoose.model('Trip', TripSchema);
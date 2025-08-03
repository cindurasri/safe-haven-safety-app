const mongoose = require('mongoose');

const DangerZoneSchema = new mongoose.Schema({
  name: String,
  mapLink: String,
  coordinates: {
    lat: Number,
    lng: Number,
  },
});

module.exports = mongoose.model('DangerZone', DangerZoneSchema);

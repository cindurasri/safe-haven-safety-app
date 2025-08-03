const DangerZone = require('../models/DangerZone');

// Controller for Danger Zones

const getAllDangerZones = async (req, res) => {
  try {
    const dangerZones = await DangerZone.find({});
    console.log('Backend fetched danger zones:', dangerZones);
    res.json(dangerZones);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch danger zones' });
  }
};

module.exports = {
  getAllDangerZones,
};

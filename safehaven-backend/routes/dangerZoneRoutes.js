const express = require('express');
const router = express.Router();
const { getAllDangerZones } = require('../controllers/dangerZoneController');

router.get('/', getAllDangerZones);

module.exports = router;

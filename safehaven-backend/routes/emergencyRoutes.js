const express = require('express');
const router = express.Router();
const emergencyController = require('../controllers/emergencyController');

router.post('/sos-emotion', emergencyController.sendSOSEmotion);
router.post('/sos-inactivity', emergencyController.sendSOSInactivity);
// Removed /call route as per request to remove SOS emergency call and fail messages
// router.post('/call', emergencyController.sendEmergencyCall);
router.post('/sos-button', emergencyController.sendSOSButton);

module.exports = router;

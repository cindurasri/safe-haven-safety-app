const twilio = require('twilio');
const PersonalInfo = require('../models/PersonalInfo');
require('dotenv').config();

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
const EMERGENCY_NUMBER = '+918098636785';

// Removed duplicate imports and declarations to fix "Identifier 'twilio' has already been declared" error

// Removed sendEmergencyCall function as per request to remove SOS emergency call and fail messages

// Added back missing SOS message functions to fix "argument handler must be a function" error

exports.sendSOSEmotion = async (req, res) => {
  const { location } = req.body;

  try {
    const user = await PersonalInfo.findOne().exec();
    if (!user) {
      console.error('No user found in PersonalInfo collection');
      return res.status(500).json({ error: 'User information not found' });
    }
    const userName = `${user.firstName} ${user.lastName}`;
    const googleMapsUrl = `https://www.google.com/maps?q=${location.lat},${location.lng}`;
    const messageBody = `Emergency! ${userName} is frightened and needs help. Location: ${googleMapsUrl}`;

    await client.messages.create({
      body: messageBody,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: EMERGENCY_NUMBER,
    });

    res.status(200).json({ message: 'Emotion-based SOS sent successfully' });
  } catch (error) {
    console.error('Error in sendSOSEmotion:', error);
    res.status(500).json({ error: 'Failed to send emotion-based SOS', details: error.message });
  }
};

exports.sendSOSButton = async (req, res) => {
  const { location } = req.body;

  try {
    const user = await PersonalInfo.findOne().exec();
    if (!user) {
      console.error('No user found in PersonalInfo collection');
      return res.status(500).json({ error: 'User information not found' });
    }
    const userName = `${user.firstName} ${user.lastName}`;
    const googleMapsUrl = `https://www.google.com/maps?q=${location.lat},${location.lng}`;
    const messageBody = `Emergency! ${userName} has sent an emergency through the SOS button. Location: ${googleMapsUrl}`;

    await client.messages.create({
      body: messageBody,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: EMERGENCY_NUMBER,
    });

    res.status(200).json({ message: 'SOS button emergency message sent successfully' });
  } catch (error) {
    console.error('Error in sendSOSButton:', error);
    res.status(500).json({ error: 'Failed to send SOS button emergency message', details: error.message });
  }
};

exports.sendSOSInactivity = async (req, res) => {
  try {
    const messageBody = 'Emergency! No response detected for 5 minutes. Please check immediately.';

    await client.messages.create({
      body: messageBody,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: EMERGENCY_NUMBER,
    });

    res.status(200).json({ message: 'Inactivity-based SOS sent successfully' });
  } catch (error) {
    console.error('Error in sendSOSInactivity:', error);
    res.status(500).json({ error: 'Failed to send inactivity-based SOS', details: error.message });
  }
};

// New controller to serve TwiML XML
exports.getEmergencyTwiml = (req, res) => {
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="alice">This is an emergency call. Please check the emergency message sent to you.</Say>
</Response>`;
  res.type('text/xml');
  res.send(twiml);
};

const PersonalInfo = require('../models/PersonalInfo');
const path = require('path');
const fs = require('fs');

exports.createPersonalInfo = async (req, res) => {
  try {
    const personalInfo = new PersonalInfo(req.body);
    await personalInfo.save();
    res.status(201).json(personalInfo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getPersonalInfo = async (req, res) => {
  try {
    const personalInfo = await PersonalInfo.findOne({});
    if (!personalInfo) {
      return res.status(404).json({ message: 'Personal info not found' });
    }
    res.json(personalInfo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updatePersonalInfo = async (req, res) => {
  try {
    const personalInfo = await PersonalInfo.findOneAndUpdate({}, req.body, { new: true, upsert: true });
    res.json(personalInfo);
  } catch (error) {
    console.error('Error updating personal info:', error);
    res.status(400).json({ error: error.message });
  }
};

// New controller method to handle profile image upload
exports.uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const imagePath = `/uploads/${req.file.filename}`;

    // Update the PersonalInfo document with the image path
    const personalInfo = await PersonalInfo.findOneAndUpdate(
      {},
      { profileImage: imagePath },
      { new: true, upsert: true }
    );

    res.json({ message: 'Profile image uploaded successfully', profileImage: imagePath });
  } catch (error) {
    console.error('Error uploading profile image:', error);
    res.status(500).json({ error: error.message });
  }
};

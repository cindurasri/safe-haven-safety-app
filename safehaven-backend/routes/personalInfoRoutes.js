const express = require('express');
const router = express.Router();
const personalInfoController = require('../controllers/personalInfoController');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Set up multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, '../../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const filename = 'profile_' + Date.now() + ext;
    cb(null, filename);
  }
});

const upload = multer({ storage: storage });

router.post('/', personalInfoController.createPersonalInfo);
router.get('/', personalInfoController.getPersonalInfo);
router.put('/', personalInfoController.updatePersonalInfo);

// New route for profile image upload
router.post('/upload-profile-image', upload.single('profileImage'), personalInfoController.uploadProfileImage);

module.exports = router;

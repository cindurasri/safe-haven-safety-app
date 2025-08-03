const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const emergencyRoutes = require('./routes/emergencyRoutes');
const dangerZoneRoutes = require('./routes/dangerZoneRoutes');
const personalInfoRoutes = require('./routes/personalInfoRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');

const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from correct uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/api/emergency', emergencyRoutes);
app.use('/api/danger-zones', dangerZoneRoutes);
app.use('/api/personal-info', personalInfoRoutes);
app.use('/api/chatbot', chatbotRoutes);

mongoose.connect(process.env.MONGO_URI, {
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

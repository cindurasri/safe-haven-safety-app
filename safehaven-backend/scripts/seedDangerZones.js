require('dotenv').config();

const mongoose = require('mongoose');
const DangerZone = require('../models/DangerZone');

const mongoURI = process.env.MONGO_URI;

const dangerZonesData = [
  {
    name: 'Bengaluru City',
    mapLink: 'https://maps.google.com/?q=12.9716,77.5946',
    coordinates: { lat: 12.9716, lng: 77.5946 },
  },
  {
    name: 'Delhi City',
    mapLink: 'https://maps.google.com/?q=28.7041,77.1025',
    coordinates: { lat: 28.7041, lng: 77.1025 },
  },
  {
    name: 'Mumbai City',
    mapLink: 'https://maps.google.com/?q=19.0760,72.8777',
    coordinates: { lat: 19.0760, lng: 72.8777 },
  },
  {
    name: 'JEPPIAAR AUDITORIUM',
    mapLink: 'https://maps.app.goo.gl/Y4U7oTrttV3EjPSH6',
    coordinates: { lat: 13.0106, lng: 80.2170 },
  },
  {
    name: 'Jeppiaar engineering college-mess',
    mapLink: 'https://maps.app.goo.gl/7H5jMBHAmkY611iK6',
    coordinates: { lat: 13.0110, lng: 80.2175 },
  },
  {
    name: 'Marina Beach, Chennai',
    mapLink: 'https://maps.google.com/?q=13.0500,80.2820',
    coordinates: { lat: 13.0500, lng: 80.2820 },
  },
  {
    name: 'Meenakshi Amman Temple, Madurai',
    mapLink: 'https://maps.google.com/?q=9.9196,78.1196',
    coordinates: { lat: 9.9196, lng: 78.1196 },
  },
  {
    name: 'Ooty Botanical Gardens',
    mapLink: 'https://maps.google.com/?q=11.4098,76.6950',
    coordinates: { lat: 11.4098, lng: 76.6950 },
  },
  {
    name: 'Coimbatore Junction',
    mapLink: 'https://maps.google.com/?q=11.0056,76.9614',
    coordinates: { lat: 11.0056, lng: 76.9614 },
  },
  {
    name: 'Kanyakumari Beach',
    mapLink: 'https://maps.google.com/?q=8.0883,77.5385',
    coordinates: { lat: 8.0883, lng: 77.5385 },
  },
  {
    name: 'Kalpakkam Atomic Power Station',
    mapLink: 'https://maps.google.com/?q=12.5333,80.2000',
    coordinates: { lat: 12.5333, lng: 80.2000 },
  },
  {
    name: 'Indira nagar',
    mapLink: 'https://www.google.com/maps/place/12%C2%B029\'42.4%22N+80%C2%B008\'30.7%22E/@12.4951068,80.1392745,17z/data=!3m1!4b1!4m4!3m3!8m2!3d12.4951068!4d80.1418494?entry=ttu&g_ep=EgoyMDI1MDQzMC4xIKXMDSoASAFQAw%3D%3D',
    coordinates: { lat: 12.4951068, lng: 80.1418494 },
  },
  {
    name: 'Jeppiaar engineering college',
    mapLink: 'https://www.google.com/maps/place/13%C2%B004\'08.4%22N+80%C2%B015\'06.5%22E/@13.068911,80.2509391,18.75z/data=!4m4!3m3!8m2!3d13.069!4d80.2518?entry=ttu&g_ep=EgoyMDI1MDUwNi4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D',
    coordinates: { lat: 13.069, lng: 80.2518 },
  },
  {
    name: 'Hostel',
    mapLink: 'https://www.google.com/maps/place/12%C2%B054\'27.8%22N+80%C2%B013\'43.4%22E/@12.9078822,80.2275084,18z/data=!4m4!3m3!8m2!3d12.90772!4d80.228729?entry=ttu&g_ep=EgoyMDI1MDUwNy4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D',
    coordinates: { lat: 12.90772, lng: 80.228729 },
  },
  {
    name: 'Jeppiaar college',
    mapLink: 'https://www.google.com/maps?sca_esv=6fb1b3dcd7ad6b24&rlz=1C1SQJL_enIN942IN942&output=search&q=location+of+jeppiaar+engineering+college&source=lnms&fbs=ABzOT_CWdhQLP1FcmU5B0fn3xuWpA-dk4wpBWOGsoR7DG5zJBjnSuuKZNj-6zieDk_gkn6CyymgG_tEVFNWvBwycIom9R04i0ngVt1ZZ8CP5TcyhCJJMCCrN4YKQ9FJmnJHfgXnMZ_YpJ85YRCKUw54dL9dmgW9BfVsEnctgfcwKZqW1wLY6MydeUOk88I319EHCcLMvwcRJrwooR0BxnWXgIaQZq5hfgQ&entry=mc&ved=1t:200715&ictx=111',
    coordinates: { lat: 13.069, lng: 80.2518 },
  },
];

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('Connected to MongoDB');
    await DangerZone.deleteMany({});
    console.log('Cleared existing danger zones');
    await DangerZone.insertMany(dangerZonesData);
    console.log('Seeded danger zones data');
    mongoose.disconnect();
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });
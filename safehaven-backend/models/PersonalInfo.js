const mongoose = require('mongoose');

const TrustedContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  number: { type: String, required: true },
});

const PersonalInfoSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  dob: { type: Date, required: true },
  email: { type: String, required: true },
  language: { type: String },
  homeAddress: { type: String },
  profileImage: { type: String }, // new field for profile image URL/path
  trustedContacts: [TrustedContactSchema],
}, { timestamps: true });

module.exports = mongoose.model('PersonalInfo', PersonalInfoSchema);

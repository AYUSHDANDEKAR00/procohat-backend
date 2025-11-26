const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  image1Url: String,
  image2Url: String,
}, { timestamps: true });

module.exports = mongoose.model('Gallery', gallerySchema);

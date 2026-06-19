const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: { type: String, required: true },
  artist: { type: String, required: true },
  album: { type: String, default: '' },
  duration: { type: Number, default: 0 },
  fileUrl: { type: String, default: '' },
  coverUrl: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Song', songSchema);

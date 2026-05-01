const mongoose = require('mongoose');

const GallerySchema = new mongoose.Schema({
  image: {
    type: String,
    required: true // Cloudinary URL
  },
  caption: {
    type: String,
    trim: true
  },
  order: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Gallery', GallerySchema);

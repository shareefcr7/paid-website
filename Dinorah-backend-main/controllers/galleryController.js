const Gallery = require('../models/Gallery');

exports.createGalleryItem = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image file is required' });
    }
        const galleryData = {
            ...req.body,
            image: req.file ? `http://localhost:5000/uploads/${req.file.filename}` : null
        };
    const gallery = new Gallery(galleryData);
    await gallery.save();
    res.status(201).json(gallery);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find().sort('order');
    res.status(200).json(gallery);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateGalleryItem = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
        updateData.image = `http://localhost:5000/uploads/${req.file.filename}`;
    }
    const gallery = await Gallery.findByIdAndUpdate(req.params.id, updateData, { returnDocument: 'after', runValidators: true });
    if (!gallery) return res.status(404).json({ message: 'Gallery item not found' });
    res.status(200).json(gallery);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteGalleryItem = async (req, res) => {
  try {
    const gallery = await Gallery.findByIdAndDelete(req.params.id);
    if (!gallery) return res.status(404).json({ message: 'Gallery item not found' });
    res.status(200).json({ message: 'Gallery item deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

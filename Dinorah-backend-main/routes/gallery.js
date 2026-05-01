const express = require('express');
const router = express.Router();
const { createGalleryItem, getGallery, updateGalleryItem, deleteGalleryItem } = require('../controllers/galleryController');
const auth = require('../middlewares/auth');
const { upload } = require('../utils/cloudinary');

router.get('/', getGallery);
router.post('/', auth, upload.single('image'), createGalleryItem);
router.put('/:id', auth, upload.single('image'), updateGalleryItem);
router.delete('/:id', auth, deleteGalleryItem);

module.exports = router;

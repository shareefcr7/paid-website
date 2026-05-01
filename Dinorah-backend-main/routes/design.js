const express = require('express');
const router = express.Router();
const { createDesign, getDesigns, updateDesign, deleteDesign } = require('../controllers/designController');
const auth = require('../middlewares/auth');
const { upload } = require('../utils/cloudinary');

router.get('/', getDesigns);
router.post('/', auth, upload.single('image'), createDesign);
router.put('/:id', auth, upload.single('image'), updateDesign);
router.delete('/:id', auth, deleteDesign);

module.exports = router;

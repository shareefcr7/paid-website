const Design = require('../models/Design');

exports.createDesign = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Image file is required' });
    }
    const designData = {
      ...req.body,
      image: req.file ? `http://localhost:5000/uploads/${req.file.filename}` : null
    };
    const design = new Design(designData);
    await design.save();
    res.status(201).json(design);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getDesigns = async (req, res) => {
  try {
    const designs = await Design.find().populate('category').sort('-createdAt');
    res.status(200).json(designs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDesign = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
      updateData.image = `http://localhost:5000/uploads/${req.file.filename}`;
    }
    const design = await Design.findByIdAndUpdate(req.params.id, updateData, { returnDocument: 'after', runValidators: true }).populate('category');
    if (!design) return res.status(404).json({ message: 'Design not found' });
    res.status(200).json(design);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteDesign = async (req, res) => {
  try {
    const design = await Design.findByIdAndDelete(req.params.id);
    if (!design) return res.status(404).json({ message: 'Design not found' });
    res.status(200).json({ message: 'Design deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

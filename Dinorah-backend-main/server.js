const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));
app.use('/api/categories', require('./routes/category'));
app.use('/api/designs', require('./routes/design'));
app.use('/api/gallery', require('./routes/gallery'));

// MongoDB and Server init
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Auto-create admin user
    try {
      const User = require('./models/User');
      const bcrypt = require('bcryptjs');
      const adminEmail = 'superadmin@dinorah.com';
      const existingAdmin = await User.findOne({ email: adminEmail });
      
      if (!existingAdmin) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('adminpassword123', salt);
        await User.create({
          name: 'Super Admin',
          email: adminEmail,
          password: hashedPassword,
          role: 'admin'
        });
        console.log('Super Admin user created automatically.');
      } else {
        // Ensure role is admin
        if (existingAdmin.role !== 'admin') {
          existingAdmin.role = 'admin';
          await existingAdmin.save();
          console.log('Existing superadmin role updated to admin.');
        }
      }
    } catch (adminErr) {
      console.error('Failed to init admin user:', adminErr);
    }
    // Global error handler to catch Multer/Cloudinary errors and return as JSON
    app.use((err, req, res, next) => {
      console.error('Global Error:', err);
      require('fs').appendFileSync('error.log', new Date().toISOString() + ' - ' + (err.stack || err.message) + '\n');
      res.status(500).json({ message: err.message || 'An unknown error occurred during the request.' });
    });

    // Nodemon restart trigger 10
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB:', err);
  });

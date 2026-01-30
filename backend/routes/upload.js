// routes/upload.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Book = require('../models/book');

const router = express.Router();

// Ensure the uploads directory exists
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Multer storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const safeName = Date.now() + '-' + file.originalname
      .replace(/\s+/g, '-')        // Replace spaces with dashes
      .replace(/[^\w\-\.]/gi, ''); // Remove unsafe characters
    cb(null, safeName);
  }
});

// Multer upload setup
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  }
});

// POST: Upload a book
  router.post('/', (req, res) => {
    upload.single('book')(req, res, async (err) => {
      if (err) {
        console.error('Multer Error:', err.message);
        return res.status(400).json({ error: err.message });
      }
  
      try {
        const { title, author, category } = req.body;
        const relativePath = '/uploads/' + req.file.filename;  // << Only uploads/filename.pdf
  
        const newBook = new Book({ title, author, category, pdfPath: relativePath });
        await newBook.save();
  
        res.status(201).json({ message: 'Book uploaded!', book: newBook });
      } catch (err) {
        console.error('Server Error:', err.message);
        res.status(500).json({ error: err.message });
      }
    });
  });
  
  module.exports = router;

const express = require('express');
const router = express.Router();
const Contact = require('../models/contact');

router.post('/contact', async (req, res) => {
  console.log('✅ POST /contact route hit with:', req.body);
  try {
    const { name, email, message } = req.body;
    const newMessage = new Contact({ name, email, message });
    await newMessage.save();
    res.status(200).json({ message: 'Message received!' });
  } catch (error) {
    console.error('Error saving contact:', error);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

module.exports = router;

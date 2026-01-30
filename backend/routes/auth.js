const express = require('express');
const router = express.Router();
const User = require('../models/user');

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    console.log('❌ Missing fields');
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const newUser = new User({ username, email, password });
    console.log('🟡 Attempting to save:', newUser);

    await newUser.save();

    console.log('✅ User saved:', newUser);
    res.status(201).json({ message: 'Registration successful!' });
  } catch (err) {
    console.error('❌ Error saving user:', err);
    res.status(500).json({ message: 'Error saving user' });
  }
});



router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required.' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    console.log('✅ User logged in:', user.username);
    res.status(200).json({ message: 'Login successful!', username: user.username });
  } catch (err) {
    console.error('❌ Login error:', err);
    res.status(500).json({ message: 'Server error during login.' });
  }
});


module.exports = router;

const express = require('express');
const User = require('../models/User');

const router = express.Router();

// Subscribe a new user
router.post('/subscribe', async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: 'Email PORFA' });
    }

    try {
        const newUser = new User({ email });
        await newUser.save();
        res.status(201).json({ message: 'Te haz suscrito' });
    } catch (error) {
        res.status(500).json({ message: 'nao funciono', error });
    }
});

module.exports = router;
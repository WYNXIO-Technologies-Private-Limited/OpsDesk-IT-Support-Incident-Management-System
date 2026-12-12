
const express = require('express');

const router = express.Router();

const { registerUser } = require('../controllers/authController');

// POST - User Registration
router.post('/register', registerUser);

module.exports = router;

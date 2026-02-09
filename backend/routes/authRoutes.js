const express = require('express');
const router = express.Router();
const {
  register,
  login,
  getPatients,
  getDoctors,
  getMe
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/patients', protect, getPatients);
router.get('/doctors', getDoctors);
router.get('/me', protect, getMe);

module.exports = router;

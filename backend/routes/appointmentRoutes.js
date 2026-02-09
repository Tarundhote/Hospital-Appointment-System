const express = require('express');
const router = express.Router();
const {
  bookAppointment,
  getAppointments,
  getAppointment,
  cancelAppointment,
  updateAppointmentStatus,
  getAllAppointments
} = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('patient'), bookAppointment);
router.get('/', protect, getAppointments);
router.get('/all', protect, getAllAppointments);
router.get('/:id', protect, getAppointment);
router.put('/:id/cancel', protect, cancelAppointment);
router.put('/:id/status', protect, authorize('doctor'), updateAppointmentStatus);

module.exports = router;

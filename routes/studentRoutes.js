const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// All student routes require authentication and 'student' role
router.use(authMiddleware);
router.use(roleMiddleware('student'));

router.post('/apply-leave', studentController.applyLeave);
router.get('/my-leaves', studentController.getMyLeaves);
router.post('/complaint', studentController.submitComplaint);
router.get('/my-complaints', studentController.getMyComplaints);
router.get('/profile', studentController.getProfile);

module.exports = router;

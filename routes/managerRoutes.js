const express = require('express');
const router = express.Router();
const managerController = require('../controllers/managerController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

// All manager routes require authentication and 'manager' role
router.use(authMiddleware);
router.use(roleMiddleware('manager'));

router.get('/all-leaves', managerController.getAllLeaves);
router.put('/leave/:id', managerController.updateLeaveStatus);
router.get('/all-complaints', managerController.getAllComplaints);
router.put('/complaint/:id', managerController.updateComplaintStatus);

module.exports = router;

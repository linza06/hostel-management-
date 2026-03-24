const express = require('express');
const router = express.Router();
const noticeController = require('../controllers/noticeController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.use(authMiddleware);

// All authenticated users can read notices
router.get('/', noticeController.getNotices);

// Only managers can create/delete notices
router.post('/', roleMiddleware('manager'), noticeController.createNotice);
router.delete('/:id', roleMiddleware('manager'), noticeController.deleteNotice);

module.exports = router;

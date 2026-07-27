const express = require('express');
 const router = express.Router();
 const { protect } = require('../middleware/authMiddleware');
 const { addResponse, getResponses } = require('../controllers/responseController');
 router.post('/:complaintId/responses', protect, addResponse);
 router.get('/:complaintId/responses', protect, getResponses);
 module.exports = router;
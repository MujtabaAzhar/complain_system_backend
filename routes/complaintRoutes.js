const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');
 const {
 createComplaint, getComplaints, getComplaint,
 updateComplaint, deleteComplaint,
 } = require('../controllers/complaintController');
 router.post('/', protect, authorize('customer'), upload.array('attachments', 5), createComplaint);
 router.get('/', protect, getComplaints);
 router.get('/:id', protect, getComplaint);
 router.put('/:id', protect, authorize('admin', 'employee'), updateComplaint);
 router.delete('/:id', protect, authorize('admin'), deleteComplaint);
 module.exports = router;
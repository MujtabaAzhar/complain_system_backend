const express = require('express');
const router = express.Router();
const {protect, authorize} = require('../middleware/authMiddleware');
const {
    createDepartment, getDepartments, getDepartment, updateDepartment, deleteDepartment,
} = require('../controllers/departmentController');

//Logged In user list
router.get('/', protect, getDepartments);
router.get('/:id', protect, getDepartment);

//Admin Can create, update and delete
router.post('/', protect, authorize('admin'), createDepartment);
router.put('/:id', protect, authorize('admin'), updateDepartment);
router.delete('/:id', protect, authorize('admin'), deleteDepartment);

module.exports = router;
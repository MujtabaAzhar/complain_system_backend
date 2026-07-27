const Department = require('../models/Department');

//Create - POST /api/department

const createDepartment = async (req,res) => {
    try{
        const dept = await Department.create(req.body);
        res.status(201).json(dept);
    } catch (error){
        res.status(400).json({message: error.message});
    }
};

//Read All - GET /api/department
const getDepartments = async (req,res) => {
    const depts = await Department.find().sort('-createdAt');
    res.json(depts);
};

// READ ONE — GET /api/departments/:id
const getDepartment = async (req, res) => {
    const dept = await Department.findById(req.params.id);
    if(!dept) return res.status(404).json({message: 'Department Not Found'});
    res.json(dept);
};

// UPDATE — PUT /api/departments/:id
const updateDepartment = async (req, res) => {
    const dept = await Department.findByIdAndUpdate(req.params.id, req.body, {
        new: true, runValidators: true,
    });
    if(!dept) return res.status(404).json({message: 'Department Not Found'});
    res.json(dept);
};

 // DELETE — DELETE /api/departments/:id
 const deleteDepartment = async (req,res) => {
    const dept = await Department.findByIdAndDelete(req.params.id);
    if(!dept) return res.status(404).json({message: 'Department Not Found'});
    res.json(dept);
 };

 module.exports = {
    createDepartment, getDepartments, getDepartment, updateDepartment, deleteDepartment,
 };
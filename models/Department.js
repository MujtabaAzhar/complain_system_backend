const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Department Name is Required.'],
        unique: true,        
    },
    description: {
        type: String,
        default: '',
    },
}, {timestamps: true});

module.exports = mongoose.model('Department', departmentSchema);
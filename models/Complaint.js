const mongoose = require('mongoose');
const Department = require('./Department');
const complainSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is Required'],
    },
    description: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['open', 'in-progress', 'resolved', 'closed'],
        default: 'open',
    },
    priority: {
        type: String,
        enum: ['low','medium', 'high', 'critical'],
    },
    //who create this complain e.g Customer Info
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
//which employee is selected

assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
},

department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    default: null,
},

// Files attached by the customer when creating the complaint
attachments: [
    {
        url: String,           // Vercel Blob ka public URL (naye attachments)
        fileName: String,      // storage key / purana disk filename (unique)
        originalName: String,  // name the user uploaded
        mimeType: String,      // e.g. image/png, application/pdf
        size: Number,          // bytes
    },
],
},{timestamps: true});

module.exports = mongoose.model('Complain', complainSchema);
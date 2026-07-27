const Complaint = require('../models/Complaint');
//Create - customer complain 
const createComplaint = async (req, res) => {
    try {
        // Files parsed by multer live on req.files
        const attachments = (req.files || []).map((f) => ({
            fileName: f.filename,
            originalName: f.originalname,
            mimeType: f.mimetype,
            size: f.size,
        }));

        const complaint = await Complaint.create({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            customer: req.user._id,
            attachments,
        });
        res.status(201).json(complaint);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//Read - According to Role
const getComplaints = async (req, res) => {
    let filter = {};
    if (req.user.role === 'customer') {
        filter.customer = req.user._id;
    }
    else if (req.user.role === 'employee') {
        filter.assignedTo = req.user._id;
    }
    // Show all to admin
    const complaints = await Complaint.find(filter)
        .populate('customer', 'name email')
        .populate('assignedTo', 'name email')
        .populate('department', 'name')
        .sort('-createdAt');
    res.json(complaints);
};

const getComplaint = async (req, res) => {
    const complaint = await Complaint.findById(req.params.id)
        .populate('customer', 'name email')
        .populate('assignedTo', 'name email')
        .populate('department', 'name');
    if (!complaint) return res.status(404).json({ message: 'Complain not found' });
    res.json(complaint);
};

// Update Status

const updateComplaint = async (req, res) => {
    const complaint = await Complaint.findByIdAndUpdate(
        req.params.id, req.body, { new: true, runValidators: true }
    );
    if (!complaint) return res.status(404).json({ message: 'Complain not found' });
    res.json(complaint);
};



//delete

const deleteComplaint = async (req, res) => {
    const complaint = await Complaint.findByIdAndDelete(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complain not found' });
    res.json({ message: 'Complaint deleted' });

};

module.exports = {
    createComplaint, getComplaints, getComplaint,
    updateComplaint, deleteComplaint,
};

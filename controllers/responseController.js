const Response = require('../models/Response');
// Complaint pe naya response add karo
const addResponse = async (req, res) => {
    try {
        const response = await Response.create({
            complaint: req.params.complaintId,
            user: req.user._id,
            message: req.body.message,
        });
        res.status(201).json(response);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
// Ek complaint ke saare responses lao
const getResponses = async (req, res) => {
    const responses = await Response.find({ complaint: req.params.complaintId })
        .populate('user', 'name role')
        .sort('createdAt');
    res.json(responses);
};
module.exports = { addResponse, getResponses };
const LeaveModel = require('../models/leaveModel');
const ComplaintModel = require('../models/complaintModel');
const StudentDetailsModel = require('../models/studentDetailsModel');

exports.applyLeave = async (req, res) => {
    try {
        const { from_date, to_date, reason } = req.body;
        const userId = req.user.id; // from authMiddleware

        if (!from_date || !to_date || !reason) {
            return res.status(400).json({ message: 'Please provide all fields' });
        }

        await LeaveModel.createLeave(userId, from_date, to_date, reason);
        res.status(201).json({ message: 'Leave request submitted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getMyLeaves = async (req, res) => {
    try {
        const userId = req.user.id;
        const leaves = await LeaveModel.getLeavesByUserId(userId);
        res.json(leaves);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.submitComplaint = async (req, res) => {
    try {
        const { title, description } = req.body;
        const userId = req.user.id;

        if (!title || !description) {
            return res.status(400).json({ message: 'Please provide title and description' });
        }

        await ComplaintModel.createComplaint(userId, title, description);
        res.status(201).json({ message: 'Complaint submitted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getMyComplaints = async (req, res) => {
    try {
        const userId = req.user.id;
        const complaints = await ComplaintModel.getComplaintsByUserId(userId);
        res.json(complaints);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const profile = await StudentDetailsModel.getDetailsByUserId(userId);
        if (!profile) {
            return res.status(404).json({ message: 'Profile not found' });
        }
        res.json(profile);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

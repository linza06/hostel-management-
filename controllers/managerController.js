const LeaveModel = require('../models/leaveModel');
const ComplaintModel = require('../models/complaintModel');

exports.getAllLeaves = async (req, res) => {
    try {
        const leaves = await LeaveModel.getAllLeaves();
        res.json(leaves);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateLeaveStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['Approved', 'Rejected'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const affectedRows = await LeaveModel.updateLeaveStatus(id, status);
        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Leave not found' });
        }

        res.json({ message: `Leave ${status.toLowerCase()} successfully` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getAllComplaints = async (req, res) => {
    try {
        const complaints = await ComplaintModel.getAllComplaints();
        res.json(complaints);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateComplaintStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['Resolved', 'Pending'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const affectedRows = await ComplaintModel.updateComplaintStatus(id, status);
        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Complaint not found' });
        }

        res.json({ message: `Complaint marked as ${status.toLowerCase()}` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

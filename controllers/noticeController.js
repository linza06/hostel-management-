const NoticeModel = require('../models/noticeModel');

exports.createNotice = async (req, res) => {
    try {
        const { title, content } = req.body;
        
        if (!title || !content) {
            return res.status(400).json({ message: 'Please provide title and content' });
        }

        await NoticeModel.createNotice(title, content);
        res.status(201).json({ message: 'Notice created successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.getNotices = async (req, res) => {
    try {
        const notices = await NoticeModel.getAllNotices();
        res.json(notices);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.deleteNotice = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await NoticeModel.deleteNotice(id);
        
        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Notice not found' });
        }

        res.json({ message: 'Notice deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

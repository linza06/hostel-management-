const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
const StudentDetailsModel = require('../models/studentDetailsModel');

exports.signup = async (req, res) => {
    try {
        const { name, email, password, role, address, contact_number, branch, year_of_study } = req.body;

        if (!name || !email || !password || !role) {
            return res.status(400).json({ message: 'Please provide all core fields' });
        }

        if (role === 'student') {
            if (!address || !contact_number || !branch || !year_of_study) {
                return res.status(400).json({ message: 'Please provide all student details' });
            }
        }

        if (role !== 'student' && role !== 'manager') {
            return res.status(400).json({ message: 'Invalid role' });
        }

        const existingUser = await UserModel.getUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const userId = await UserModel.createUser(name, email, hashedPassword, role);

        if (role === 'student') {
            await StudentDetailsModel.createDetails(userId, address, contact_number, branch, year_of_study);
        }

        res.status(201).json({ message: 'User created successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide email and password' });
        }

        const user = await UserModel.getUserByEmail(email);
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const payload = { id: user.id, role: user.role };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({ token, role: user.role, name: user.name });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

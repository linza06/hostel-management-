const pool = require('../config/db');

class StudentDetailsModel {
    static async createDetails(userId, address, contactNumber, branch, yearOfStudy) {
        const [result] = await pool.execute(
            'INSERT INTO student_details (user_id, address, contact_number, branch, year_of_study) VALUES (?, ?, ?, ?, ?)',
            [userId, address, contactNumber, branch, yearOfStudy]
        );
        return result.insertId;
    }

    static async getDetailsByUserId(userId) {
        const query = `
            SELECT sd.*, u.email
            FROM student_details sd
            JOIN users u ON sd.user_id = u.id
            WHERE sd.user_id = ?
        `;
        const [rows] = await pool.execute(query, [userId]);
        return rows[0];
    }
}

module.exports = StudentDetailsModel;

const pool = require('../config/db');

class ComplaintModel {
    static async createComplaint(userId, title, description) {
        const [result] = await pool.execute(
            'INSERT INTO complaints (user_id, title, description) VALUES (?, ?, ?)',
            [userId, title, description]
        );
        return result.insertId;
    }

    static async getComplaintsByUserId(userId) {
        const [rows] = await pool.execute('SELECT * FROM complaints WHERE user_id = ? ORDER BY id DESC', [userId]);
        return rows;
    }

    static async getAllComplaints() {
        const query = `
            SELECT c.id, c.title, c.description, c.status, u.name as student_name 
            FROM complaints c
            JOIN users u ON c.user_id = u.id
            ORDER BY c.id DESC
        `;
        const [rows] = await pool.execute(query);
        return rows;
    }

    static async updateComplaintStatus(id, status) {
        const [result] = await pool.execute('UPDATE complaints SET status = ? WHERE id = ?', [status, id]);
        return result.affectedRows;
    }
}

module.exports = ComplaintModel;

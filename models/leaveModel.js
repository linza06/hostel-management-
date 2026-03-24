const pool = require('../config/db');

class LeaveModel {
    static async createLeave(userId, fromDate, toDate, reason) {
        const [result] = await pool.execute(
            'INSERT INTO leaves (user_id, from_date, to_date, reason) VALUES (?, ?, ?, ?)',
            [userId, fromDate, toDate, reason]
        );
        return result.insertId;
    }

    static async getLeavesByUserId(userId) {
        const [rows] = await pool.execute('SELECT * FROM leaves WHERE user_id = ? ORDER BY id DESC', [userId]);
        return rows;
    }

    static async getAllLeaves() {
        const query = `
            SELECT l.id, l.from_date, l.to_date, l.reason, l.status, u.name as student_name 
            FROM leaves l 
            JOIN users u ON l.user_id = u.id
            ORDER BY l.id DESC
        `;
        const [rows] = await pool.execute(query);
        return rows;
    }

    static async updateLeaveStatus(id, status) {
        const [result] = await pool.execute('UPDATE leaves SET status = ? WHERE id = ?', [status, id]);
        return result.affectedRows;
    }
}

module.exports = LeaveModel;

const pool = require('../config/db');

class NoticeModel {
    static async createNotice(title, content) {
        const [result] = await pool.execute(
            'INSERT INTO notices (title, content) VALUES (?, ?)',
            [title, content]
        );
        return result.insertId;
    }

    static async getAllNotices() {
        const [rows] = await pool.execute('SELECT * FROM notices ORDER BY id DESC');
        return rows;
    }

    static async deleteNotice(id) {
        const [result] = await pool.execute('DELETE FROM notices WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = NoticeModel;

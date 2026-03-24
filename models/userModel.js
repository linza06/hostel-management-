const pool = require('../config/db');

class UserModel {
    static async createUser(name, email, hashedPassword, role) {
        const [result] = await pool.execute(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, role]
        );
        return result.insertId;
    }

    static async getUserByEmail(email) {
        const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    static async getUserById(id) {
        const [rows] = await pool.execute('SELECT id, name, email, role FROM users WHERE id = ?', [id]);
        return rows[0];
    }
}

module.exports = UserModel;

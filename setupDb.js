const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

async function setup() {
    try {
        console.log('Connecting to MySQL (without specific DB to create it first)...');
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        });

        console.log('Creating database if not exists...');
        await connection.query('CREATE DATABASE IF NOT EXISTS hostel_management;');
        await connection.query('USE hostel_management;');

        console.log('Reading database.sql...');
        const sqlPath = path.join(__dirname, 'database.sql');
        const sqlContent = fs.readFileSync(sqlPath, 'utf-8');
        
        // Split queries by semicolon and filter empty ones
        const queries = sqlContent.split(';').map(q => q.trim()).filter(q => q.length > 0);

        console.log('Executing tables creation...');
        for (const query of queries) {
            await connection.query(query);
            console.log('Executed query successfully.');
        }

        console.log('Database setup complete!');
        await connection.end();
        process.exit(0);

    } catch (err) {
        console.error('Error setting up DB:', err);
        process.exit(1);
    }
}

setup();

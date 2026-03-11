import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// create connection pool means insted of making a new connection for every query we can reuse 
// the existing connections in the pool which improves performance and resource management

const pool = mysql.createPool({

    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,

    waitForConnections:true, // if all connections are in use, wait for a connection to be released before making a new one
    connectionLimit:10,
    queueLimit:0 // Unlimited queue

});

export default pool; // to reuse
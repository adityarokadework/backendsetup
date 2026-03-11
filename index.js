import dotenv from 'dotenv';
import app from './app.js';

import pool from "./db/index.js";

dotenv.config();

(async () => {

    try {
        const connection  = await pool.getConnection(); // get a connection from the pool
        console.log("your are connected to the database");
        connection.release(); // release the connection back to the pool so that it can be reused by other queries
    } catch (error) {
        console.log("Db error" , error);
        process.exit(1);
    }
    
})();


const PORT  =  process.env.PORT || 8000;

app.listen(PORT , () => {
    console.log(`server is running on port ${PORT}`);
})
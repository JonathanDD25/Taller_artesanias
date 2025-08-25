const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
dotenv.config(); //errores en tipeado "mysqlw" y createpool sin la P

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || "taller_1",
    waitForConnections: true,
    connectionLimit: 10,
    queveLimit: 0
});
module.exports = pool;
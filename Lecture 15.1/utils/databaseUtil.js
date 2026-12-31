const mysql = require('mysql2');

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "1w3r5y7i9p",
    database: "airbnb"
});

module.exports = pool.promise();
const {Pool} = require("pg");
require("dotenv").config({path: '../.env'});

const pool = new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
    database:process.env.DB_NAME,
    max: 20
});

module.exports = pool;
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  password: 'password',
  database: 'wad',
  host: 'localhost',
  port: 5432,
});

pool.query(`
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(200) NOT NULL UNIQUE,
    password VARCHAR(200) NOT NULL
  );
`).then(() => console.log('users table ready'))
  .catch(err => console.error(err));

module.exports = pool;
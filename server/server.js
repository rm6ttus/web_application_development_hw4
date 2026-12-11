const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('./database');

const app = express();
const port = 3000;
const secret = process.env.JWT_SECRET || 'change-this-secret';
const maxAge = 60 * 60; // 1 hour, in seconds

app.use(cors({ origin: 'http://localhost:8080', credentials: true }));
app.use(express.json());
app.use(cookieParser());

const generateJWT = (id) => jwt.sign({ id }, secret, { expiresIn: maxAge });

const sendToken = (res, status, id) => {
  const token = generateJWT(id);
  res.cookie('jwt', token, { maxAge: maxAge * 1000, httpOnly: true })
     .status(status)
     .json({ user_id: id, token });
};

// SIGNUP: check whether the user exists, insert if not, return a JWT
app.post('/auth/signup', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password are required' });

    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0)
      return res.status(409).json({ error: 'User already exists' });

    const hash = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id',
      [email, hash]
    );
    sendToken(res, 201, rows[0].id);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// LOGIN: check credentials, return a JWT
app.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (rows.length === 0)
      return res.status(401).json({ error: 'User is not registered' });

    const valid = await bcrypt.compare(password, rows[0].password);
    if (!valid) return res.status(401).json({ error: 'Incorrect password' });

    sendToken(res, 200, rows[0].id);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Used by the Vue router to protect the home page
app.get('/auth/authenticate', (req, res) => {
  const token = req.cookies.jwt;
  if (!token) return res.json({ authenticated: false });
  jwt.verify(token, secret, (err) => res.json({ authenticated: !err }));
});

app.get('/auth/logout', (req, res) => {
  res.clearCookie('jwt').json({ msg: 'Logged out' });
});

app.listen(port, () => console.log(`Server listening on port ${port}`));
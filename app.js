const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./db');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const SECRET = "secret123";


// 🔐 REGISTER
app.post('/register', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "All fields required" });
  }

  const hashed = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (email, password, role) VALUES (?, ?, ?)",
    [email, hashed, 'user'],
    (err) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json({ message: "User registered" });
    }
  );
});


// 🔐 LOGIN
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err || result.length === 0) {
        return res.status(400).json({ error: "User not found" });
      }
      console.log(req.body);

      const user = result[0];

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) return res.status(400).json({ error: "Invalid password" });

      const token = jwt.sign({ id: user.id, role: user.role }, SECRET);

      res.json({ token });
    }
  );
});


// 🔒 AUTH MIDDLEWARE
function auth(req, res, next) {
  const token = req.headers.authorization;

  if (!token) return res.status(401).json({ error: "No token" });

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}


// 📦 CREATE TASK
app.post('/tasks', auth, (req, res) => {
  const { title } = req.body;

  db.query(
    "INSERT INTO tasks (title, user_id) VALUES (?, ?)",
    [title, req.user.id],
    (err) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json({ message: "Task created" });
    }
  );
});


// 📦 GET TASKS
app.get('/tasks', auth, (req, res) => {
  db.query(
    "SELECT * FROM tasks WHERE user_id = ?",
    [req.user.id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "DB error" });
      res.json(result);
    }
  );
});


app.listen(3000, () => console.log("Server running on 3000"));
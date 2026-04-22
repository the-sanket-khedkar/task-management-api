const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',   // VERY IMPORTANT (XAMPP default)
  database: 'test_db'
});

db.connect(err => {
  if (err) throw err;
  console.log("DB connected");
});

module.exports = db;
const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL test connection
db.getConnection().then(connection => {
  console.log('✅ MySQL connected');
  connection.release();
}).catch(err => console.log('❌ DB Error:', err));

// Routes - Full API
app.get('/', (req, res) => {
  res.json({ message: '🚀 School Management System API v1 - Ready for Production!' });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/classes', require('./routes/classes'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/grades', require('./routes/grades'));

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('📚 Run SQL setup.sql first!');
  console.log('🔐 Test: POST /api/auth/login');
});


const db = require('../db');

const User = {
  // Create user (register)
  create: async (userData) => {
    const query = `
      INSERT INTO users (email, password, role, name) 
      VALUES (?, ?, ?, ?)
    `;
    return await db.execute(query, [userData.email, userData.password, userData.role, userData.name]);
  },

  // Find user by email
  findByEmail: async (email) => {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.execute(query, [email]);
    return rows[0];
  },

  // Find by ID
  findById: async (id) => {
    const query = 'SELECT * FROM users WHERE id = ?';
    const [rows] = await db.execute(query, [id]);
    return rows[0];
  }
};

module.exports = User;


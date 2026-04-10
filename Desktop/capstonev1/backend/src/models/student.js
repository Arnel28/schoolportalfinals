const db = require('../db');

const Student = {
  create: async (studentData) => {
    const query = `
      INSERT INTO students (user_id, student_id, name, grade_level, parent_email) 
      VALUES (?, ?, ?, ?, ?)
    `;
    return await db.execute(query, [studentData.user_id, studentData.student_id, studentData.name, studentData.grade_level, studentData.parent_email]);
  },

  findById: async (id) => {
    const query = 'SELECT * FROM students WHERE id = ?';
    const [rows] = await db.execute(query, [id]);
    return rows[0];
  },

  findByStudentId: async (student_id) => {
    const query = 'SELECT * FROM students WHERE student_id = ?';
    const [rows] = await db.execute(query, [student_id]);
    return rows[0];
  },

  getAll: async () => {
    const query = 'SELECT * FROM students';
    const [rows] = await db.execute(query);
    return rows;
  },

  update: async (id, data) => {
    const fields = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), id];
    const query = `UPDATE students SET ${fields} WHERE id = ?`;
    return await db.execute(query, values);
  }
};

module.exports = Student;


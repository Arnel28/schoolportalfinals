const db = require('../db');

const Class = {
  create: async (classData) => {
    const query = `
      INSERT INTO classes (code, name, teacher_id) 
      VALUES (?, ?, ?)
    `;
    return await db.execute(query, [classData.code, classData.name, classData.teacher_id]);
  },

  findById: async (id) => {
    const query = `
      SELECT c.*, u.name as teacher_name 
      FROM classes c 
      JOIN users u ON c.teacher_id = u.id 
      WHERE c.id = ?
    `;
    const [rows] = await db.execute(query, [id]);
    return rows[0];
  },

  findByCode: async (code) => {
    const query = 'SELECT * FROM classes WHERE code = ?';
    const [rows] = await db.execute(query, [code]);
    return rows[0];
  },

  getByTeacher: async (teacherId) => {
    const query = 'SELECT * FROM classes WHERE teacher_id = ?';
    const [rows] = await db.execute(query, [teacherId]);
    return rows;
  },

  getStudents: async (classId) => {
    const query = `
      SELECT s.*, cs.class_id 
      FROM students s 
      JOIN class_students cs ON s.id = cs.student_id 
      WHERE cs.class_id = ?
    `;
    const [rows] = await db.execute(query, [classId]);
    return rows;
  }
};

module.exports = Class;


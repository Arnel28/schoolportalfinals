const db = require('../db');

const Grade = {
  createOrUpdate: async (gradeData) => {
    const { student_id, class_id, subject, score, total, grade_letter } = gradeData;
    const query = `
      INSERT INTO grades (student_id, class_id, subject, score, total, grade_letter) 
      VALUES (?, ?, ?, ?, ?, ?) 
      ON DUPLICATE KEY UPDATE 
      score = VALUES(score), total = VALUES(total), grade_letter = VALUES(grade_letter)
    `;
    return await db.execute(query, [student_id, class_id, subject, score, total, grade_letter]);
  },

  getStudentGrades: async (studentId) => {
    const query = `
      SELECT g.*, c.name as class_name 
      FROM grades g 
      JOIN classes c ON g.class_id = c.id 
      WHERE g.student_id = ?
    `;
    const [rows] = await db.execute(query, [studentId]);
    return rows;
  },

  getClassGrades: async (classId) => {
    const query = `
      SELECT g.*, s.name as student_name 
      FROM grades g 
      JOIN students s ON g.student_id = s.id 
      WHERE g.class_id = ?
    `;
    const [rows] = await db.execute(query, [classId]);
    return rows;
  }
};

module.exports = Grade;


const db = require('../db');

const Attendance = {
  mark: async (classId, studentId, status, teacherId) => {
    const query = `
      INSERT INTO attendance (class_id, student_id, date, status) 
      VALUES (?, ?, CURDATE(), ?) 
      ON DUPLICATE KEY UPDATE status = ?
    `;
    return await db.execute(query, [classId, studentId, status, status]);
  },

  getClassAttendance: async (classId, date) => {
    const query = `
      SELECT a.*, s.name as student_name 
      FROM attendance a 
      JOIN students s ON a.student_id = s.id 
      WHERE a.class_id = ? AND a.date = ?
    `;
    const [rows] = await db.execute(query, [classId, date]);
    return rows;
  },

  getStudentAttendance: async (studentId, classId) => {
    const query = `
      SELECT * FROM attendance 
      WHERE student_id = ? AND class_id = ? 
      ORDER BY date DESC
    `;
    const [rows] = await db.execute(query, [studentId, classId]);
    return rows;
  }
};

module.exports = Attendance;


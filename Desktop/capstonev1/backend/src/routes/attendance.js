const express = require('express');
const Attendance = require('../models/attendance');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Mark attendance for class (teacher)
router.post('/:classId', authenticateToken, async (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ error: 'Teacher only' });
  }

  try {
    const attendances = req.body.attendances; // [{student_id, status}]
    const results = [];
    for (const att of attendances) {
      results.push(await Attendance.mark(req.params.classId, att.student_id, att.status, req.user.id));
    }
    res.json({ message: 'Attendance marked', results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get today's class attendance
router.get('/:classId/today', authenticateToken, async (req, res) => {
  try {
    const attendance = await Attendance.getClassAttendance(req.params.classId, new Date().toISOString().split('T')[0]);
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;


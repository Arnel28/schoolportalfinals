const express = require('express');
const Grade = require('../models/grade');
const authenticateToken = require('../middleware/auth');
const { sendAlert } = require('../utils/email');

const router = express.Router();

// Enter/update grade
router.post('/:classId', authenticateToken, async (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ error: 'Teacher only' });
  }

  try {
    const grades = req.body.grades; // [{student_id, subject, score, total}]
    const results = [];
    
    for (const grade of grades) {
      const result = await Grade.createOrUpdate({
        ...grade,
        class_id: req.params.classId
      });
      
      // Early warning check (score < 75%)
      if (grade.score / grade.total < 0.75) {
        const student = await require('../models/student').findById(grade.student_id);
        if (student && student.parent_email) {
          sendAlert(student.parent_email, student.name, {
            title: 'Low Grade Alert',
            message: `Low score in ${grade.subject}: ${grade.score}/${grade.total}`
          });
        }
      }
      
      results.push(result);
    }
    
    res.json({ message: 'Grades updated', results });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get class grades
router.get('/:classId', authenticateToken, async (req, res) => {
  try {
    const grades = await Grade.getClassGrades(req.params.classId);
    res.json(grades);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;


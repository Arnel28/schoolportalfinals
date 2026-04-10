const express = require('express');
const Class = require('../models/class');
const authenticateToken = require('../middleware/auth');
const db = require('../db');

const router = express.Router();

// Create class (teacher only)
router.post('/', authenticateToken, async (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ error: 'Only teachers can create classes' });
  }
  
  try {
    const classData = { ...req.body, teacher_id: req.user.id };
    const result = await Class.create(classData);
    res.status(201).json({ id: result.insertId, ...classData });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get teacher's classes
router.get('/my-classes', authenticateToken, async (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ error: 'Only teachers access' });
  }
  
  try {
    const classes = await Class.getByTeacher(req.user.id);
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get class details with students
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const classInfo = await Class.findById(req.params.id);
    if (!classInfo) return res.status(404).json({ error: 'Class not found' });
    
    const students = await Class.getStudents(req.params.id);
    res.json({ ...classInfo, students });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;


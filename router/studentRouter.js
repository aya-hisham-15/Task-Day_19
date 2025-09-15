const express = require('express');
const router = express.Router()
const addStudent = require('../controllers/student/addStudent');
const editStudent = require('../controllers/student/editStudent');
const getAllStudents = require('../controllers/student/getAllStudents');
const getStudentById = require('../controllers/student/getStudentByID');
const deleteStudent = require('../controllers/student/deleteStudent');



router.post('/students', addStudent);
router.put('/students/:id', editStudent);
router.get('/students', getAllStudents);
router.get('/students/:id', getStudentById);
router.delete('/students/:id', deleteStudent);

module.exports = router;
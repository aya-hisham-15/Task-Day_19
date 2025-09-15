const {studentData} = require('../../models/student')

const getAllStudents = async (req, res) => {
  try {
    const students = await studentData.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = getAllStudents;

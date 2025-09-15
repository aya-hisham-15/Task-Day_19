const {studentData} = require('../../models/student')

const addStudent = async (req, res) => {
  try {
    const { name, email, password, age, phone, trainings } = req.body;

    const newStudent = new studentData({ name, email, password, age, phone, trainings })
    await newStudent.save();

    res.status(201).json({ message: "Student added successfully", student: newStudent })
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = addStudent;
const {studentData} = require('../../models/student')

const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await studentData.findById(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = getStudentById;

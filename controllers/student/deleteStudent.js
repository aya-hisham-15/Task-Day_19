const {studentData} = require('../../models/student')

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedStudent = await studentData.findByIdAndDelete(id) 

    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" })
    }

    res.json({ message: "Student deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = deleteStudent;

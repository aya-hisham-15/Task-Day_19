const {studentData} = require('../../models/student')

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedStudent = await studentData.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" })
    }

    res.json({ message: "Student updated successfully", student: updatedStudent })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = updateStudent;

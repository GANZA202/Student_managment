const Student = require("../models/studentModel");

// GET ALL
exports.getStudents = async (req, res) => {
  try {
    const data = await Student.getAllStudents();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE
exports.createStudent = async (req, res) => {
  try {
    await Student.createStudent(req.body);
    res.json({ message: "Student added successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
exports.updateStudent = async (req, res) => {
  try {
    await Student.updateStudent(req.params.id, req.body);
    res.json({ message: "Student updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
exports.deleteStudent = async (req, res) => {
  try {
    await Student.deleteStudent(req.params.id);
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
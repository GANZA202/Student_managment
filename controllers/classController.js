const Class = require("../models/classModels");

// GET ALL CLASSES
exports.getClasses = async (req, res) => {
  try {
    const data = await Class.getAllClasses();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE CLASS
exports.createClass = async (req, res) => {
  try {
    const { class_name, grade_level } = req.body;

    if (!class_name || !grade_level) {
      return res.status(400).json({ message: "All fields required" });
    }

    await Class.createClass(class_name, grade_level);

    res.json({ message: "Class created successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE CLASS
exports.deleteClass = async (req, res) => {
  try {
    await Class.deleteClass(req.params.id);
    res.json({ message: "Class deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const db = require("../config/db");

// GET all classes
const getAllClasses = async () => {
  const [rows] = await db.query(
    "SELECT * FROM classes ORDER BY created_at DESC"
  );
  return rows;
};

// CREATE class
const createClass = async (class_name, grade_level) => {
  const [result] = await db.query(
    "INSERT INTO classes (class_name, grade_level) VALUES (?, ?)",
    [class_name, grade_level]
  );
  return result;
};

// DELETE class
const deleteClass = async (id) => {
  const [result] = await db.query(
    "DELETE FROM classes WHERE class_id = ?",
    [id]
  );
  return result;
};

module.exports = {
  getAllClasses,
  createClass,
  deleteClass,
};
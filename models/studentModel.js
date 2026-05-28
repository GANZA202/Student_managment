const db = require("../config/db");

// GET ALL STUDENTS (with class name)
const getAllStudents = async () => {
  const [rows] = await db.query(`
    SELECT students.*, classes.class_name
    FROM students
    JOIN classes ON students.class_id = classes.class_id
    ORDER BY students.created_at DESC
  `);
  return rows;
};

// CREATE STUDENT
const createStudent = async (data) => {
  const { first_name, last_name, age, gender, class_id } = data;

  const [result] = await db.query(
    `INSERT INTO students 
    (first_name, last_name, age, gender, class_id)
    VALUES (?, ?, ?, ?, ?)`,
    [first_name, last_name, age, gender, class_id]
  );

  return result;
};

// UPDATE STUDENT
const updateStudent = async (id, data) => {
  const { first_name, last_name, age, gender, class_id } = data;

  const [result] = await db.query(
    `UPDATE students 
     SET first_name=?, last_name=?, age=?, gender=?, class_id=?
     WHERE student_id=?`,
    [first_name, last_name, age, gender, class_id, id]
  );

  return result;
};

// DELETE STUDENT
const deleteStudent = async (id) => {
  const [result] = await db.query(
    "DELETE FROM students WHERE student_id=?",
    [id]
  );

  return result;
};

module.exports = {
  getAllStudents,
  createStudent,
  updateStudent,
  deleteStudent,
};
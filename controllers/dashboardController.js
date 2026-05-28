const db = require("../config/db");

exports.getDashboardStats = async (req, res) => {
  try {
    // Total classes
    const [[classes]] = await db.query(
      "SELECT COUNT(*) AS total FROM classes"
    );

    // Total students
    const [[students]] = await db.query(
      "SELECT COUNT(*) AS total FROM students"
    );

    // Students per class
    const [perClass] = await db.query(`
      SELECT classes.class_name, COUNT(students.student_id) AS total
      FROM classes
      LEFT JOIN students ON classes.class_id = students.class_id
      GROUP BY classes.class_id
    `);

    // Recent students
    const [recent] = await db.query(`
      SELECT students.*, classes.class_name
      FROM students
      JOIN classes ON students.class_id = classes.class_id
      ORDER BY students.created_at DESC
      LIMIT 5
    `);

    res.json({
      totalClasses: classes.total,
      totalStudents: students.total,
      studentsPerClass: perClass,
      recentStudents: recent,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
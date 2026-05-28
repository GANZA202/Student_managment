const db = require("../config/db");

// GET REPORTS BY DATE RANGE
exports.getReports = async (req, res) => {
  try {
    const { from, to } = req.query;

    // Validate dates
    if (!from || !to) {
      return res.status(400).json({
        message: "From date and To date are required",
      });
    }

    // Query students by registration date
    const [rows] = await db.query(
      `
      SELECT 
        students.student_id,
        students.first_name,
        students.last_name,
        students.gender,
        students.created_at,
        classes.class_name
      FROM students
      JOIN classes 
        ON students.class_id = classes.class_id
      WHERE DATE(students.created_at) BETWEEN ? AND ?
      ORDER BY students.created_at DESC
      `,
      [from, to]
    );

    // Return report data
    res.json({
      totalStudents: rows.length,
      reports: rows,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
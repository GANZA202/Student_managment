const db = require("../config/db");

const getReports = async (from, to) => {
  const [rows] = await db.query(
    `
    SELECT students.*, classes.class_name
    FROM students
    JOIN classes ON students.class_id = classes.class_id
    WHERE students.created_at BETWEEN ? AND ?
    ORDER BY students.created_at DESC
    `,
    [from, to]
  );

  return rows;
};

module.exports = { getReports };
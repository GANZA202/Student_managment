const Report = require("../models/reportModel");

exports.getReports = async (req, res) => {
  try {
    const { from, to } = req.query;

    if (!from || !to) {
      return res.status(400).json({ message: "Date range required" });
    }

    const data = await Report.getReports(from, to);

    res.json({
      total: data.length,
      records: data,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const express = require("express");
const router = express.Router();
const controller = require("../controllers/studentController");
const auth = require("../middleware/authMiddleware");

// GET
router.get("/", auth, controller.getStudents);

// POST
router.post("/", auth, controller.createStudent);

// PUT
router.put("/:id", auth, controller.updateStudent);

// DELETE
router.delete("/:id", auth, controller.deleteStudent);

module.exports = router;
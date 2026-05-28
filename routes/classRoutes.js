const express = require("express");
const router = express.Router();
const classController = require("../controllers/classController");
const auth = require("../middleware/authMiddleware");

// GET all classes
router.get("/", auth, classController.getClasses);

// CREATE class
router.post("/", auth, classController.createClass);

// DELETE class
router.delete("/:id", auth, classController.deleteClass);

module.exports = router;
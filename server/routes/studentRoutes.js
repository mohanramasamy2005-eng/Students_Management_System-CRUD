const express = require("express");
const router = express.Router();
const {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
  getDeletedStudents,
  restoreStudent,
} = require("../controllers/studentController");

router.route("/").get(getStudents).post(createStudent);
router.get("/deleted", getDeletedStudents);
router.put("/:id/restore", restoreStudent);

router.route("/:id").get(getStudent).put(updateStudent).delete(deleteStudent);

module.exports = router;

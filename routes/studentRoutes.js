const express = require("express");
const router = express.Router();
const studentController = require("../controller/studentController");

router.post("/student",studentController.createStudent);
router.get("/student",studentController.getstudent);
router.get("/student/:id",studentController.getStudentById);
router.put("/student/:id",studentController.updateStudent);
router.delete("/student/:id",studentController.deleteStudent);

module.exports=router;
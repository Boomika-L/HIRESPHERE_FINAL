const express = require("express");
const router = express.Router();

const studentController = require("../controllers/studentController");
const upload = require("../middleware/upload");
const auth = require("../middleware/auth");

router.post("/register", studentController.registerStudent);

router.post("/login", studentController.loginStudent);

router.get("/:id", auth, studentController.getStudentProfile);

router.put("/:id", auth, studentController.updateStudentProfile);

router.put(
  "/:id/avatar",
  auth,
  upload.single("avatar"),
  studentController.uploadAvatar
);

// Upload resume ✅
router.put(
  "/:id/resume",
  auth,
  upload.single("resume"),
  studentController.uploadResume
);

module.exports = router;

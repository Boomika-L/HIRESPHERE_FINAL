const express = require("express");
const router = express.Router();
const {
  submitApplication,
  getAllApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

router.post("/apply", submitApplication);

router.get("/", getAllApplications);

router.patch("/:id/status", updateApplicationStatus);

module.exports = router;

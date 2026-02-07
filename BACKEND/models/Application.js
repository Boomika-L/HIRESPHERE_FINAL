// backend/models/Application.js
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  studentName: String,
  studentRollNo: String,
  jobId: String,    
  jobTitle: String,
  company: String,
  email: String,
  phone: String,
  resumeLink: String, 
  status: { type: String, default: "Applied" },
  appliedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Application", applicationSchema);

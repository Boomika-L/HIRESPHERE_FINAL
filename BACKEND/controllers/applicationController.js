const Application = require("../models/Application");


const submitApplication = async (req, res) => {
  try {
    const newApplication = new Application(req.body); 
    await newApplication.save();
    res.status(201).json({ message: "Application submitted successfully", application: newApplication });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ appliedAt: -1 }); 
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await Application.findById(id);
    if (!application) return res.status(404).json({ message: "Application not found" });

    application.status = status;
    await application.save();

    res.json({ message: "Status updated", application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  submitApplication,
  getAllApplications,
  updateApplicationStatus,
};

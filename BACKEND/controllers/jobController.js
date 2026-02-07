const Job = require("../models/Job");

exports.addJobByAdmin = async (req, res) => {
  try {
    const { title, company, location, salary, description } = req.body;

    if (!company) {
      return res.status(400).json({ message: "Admin must provide company name" });
    }

    const job = await Job.create({
      title,
      company,
      location,
      salary,
      description,
      postedBy: "admin",
    });

    res.status(201).json({ job, message: "Job added by admin" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.addJobByCompany = async (req, res) => {
  try {
    const { title, company, location, salary, description } = req.body;

    if (!company) {
      return res.status(400).json({ message: "Company name missing" });
    }

    const job = await Job.create({
      title,
      company,
      location,
      salary,
      description,
      postedBy: "company",
    });

    res.status(201).json({ job, message: "Job added by company" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

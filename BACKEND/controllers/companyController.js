const Company = require("../models/Company");
const Job = require("../models/Job");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerCompany = async (req, res) => {
  const { name, email, password } = req.body;

  const existing = await Company.findOne({ email });
  if (existing) return res.status(400).json({ message: "Company exists" });

  const hashed = await bcrypt.hash(password, 10);

  await Company.create({ name, email, password: hashed });

  res.status(201).json({ message: "Company registered" });
 };

exports.loginCompany = async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });
    if (!company) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, company.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    res.json({
      message: "Login successful",
      company: { id: company._id, name: company.name, email: company.email },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

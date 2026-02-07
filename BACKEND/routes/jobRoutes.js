const express = require("express");
const router = express.Router();
const {
  addJobByAdmin,
  addJobByCompany,
  getAllJobs,
} = require("../controllers/jobController");

router.post("/admin", addJobByAdmin);

router.post("/company", addJobByCompany);

router.get("/", getAllJobs);

module.exports = router;

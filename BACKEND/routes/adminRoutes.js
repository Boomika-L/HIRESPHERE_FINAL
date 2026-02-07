const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

router.post("/add", adminController.addAdmin);

router.post("/login", adminController.loginAdmin);

module.exports = router;

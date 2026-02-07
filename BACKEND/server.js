const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");

dotenv.config({ path: "./config.env" });
const adminRoutes = require("./routes/adminRoutes");



const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes= require("./routes/applicationroutes");
const companyRoutes = require("./routes/companyRoutes");
const studentRoutes = require("./routes/studentRoutes");
const path = require("path");
const app = express();

app.use(cors());
app.use(express.json());


app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/applications", applicationRoutes);
app.use("/api/company", companyRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/jobs", jobRoutes);

mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log("DB connected successfully"))
  .catch((err) =>
    console.error("DB connection failed:", err.message)
  );

const PORT = process.env.PORT_NO || 9000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);


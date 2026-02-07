const multer = require("multer");
const path = require("path");
const fs = require("fs");

/* ---------- ENSURE UPLOADS FOLDER EXISTS ---------- */
const uploadDir = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

/* ---------- STORAGE ---------- */
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },

  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname).toLowerCase();

    if (file.fieldname === "avatar") {
      cb(null, `avatar-${Date.now()}${ext}`);
    } else if (file.fieldname === "resume") {
      cb(null, `resume-${Date.now()}${ext}`);
    } else {
      cb(new Error("Invalid field name"));
    }
  },
});

/* ---------- FILE FILTER ---------- */
const fileFilter = (req, file, cb) => {
  // Avatar → Images only
  if (file.fieldname === "avatar") {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files allowed for avatar"), false);
    }
  }

  // Resume → PDF / DOC / DOCX
  else if (file.fieldname === "resume") {
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, DOC, DOCX files allowed for resume"), false);
    }
  }

  // Unknown field
  else {
    cb(new Error("Unexpected file field"), false);
  }
};

/* ---------- MULTER INSTANCE ---------- */
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
});

module.exports = upload;

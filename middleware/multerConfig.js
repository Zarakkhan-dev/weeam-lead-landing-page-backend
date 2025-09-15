const multer = require("multer");
const fs = require("fs");
const path = require("path");
const ensureFolder = require("../utils/ensureFolder");

const uploadFolder = path.join(__dirname, "../uploads");
ensureFolder(uploadFolder);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadFolder);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });
module.exports = upload;

const mongoose = require("mongoose");

const contactSubmissionSchema = new mongoose.Schema({
  pageId: { type: mongoose.Schema.Types.ObjectId, ref: "Page" },
  fields: mongoose.Schema.Types.Mixed, // dynamic form data
}, { timestamps: true });

module.exports = mongoose.model("ContactSubmission", contactSubmissionSchema);

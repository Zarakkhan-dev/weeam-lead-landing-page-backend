const mongoose = require("mongoose");

const pageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true },
  sections: [
    {
      type: { type: String },
      content: mongoose.Schema.Types.Mixed
    }
  ],
  contactForm: [
    {
      label: String,
      type: String,
      required: Boolean
    }
  ],
  status: { type: String, enum: ["draft", "published"], default: "draft" },
  isActive: { type: Boolean, default: false }, 
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Page", pageSchema);

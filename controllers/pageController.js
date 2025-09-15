const Page = require("../models/Page");
const slugify = require("slugify");

exports.createPage = async (req, res) => {
  try {
    let { title, slug, sections, status } = req.body;

    if (!slug) {
      slug = slugify(title || "untitled", { lower: true, strict: true });
    }

    const page = await Page.create({ title, slug, sections, status });
    res.json(page);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Slug already exists" });
    }
    res.status(500).json({ error: "Failed to create page" });
  }
};

// Get All Pages
exports.getPages = async (req, res) => {
  try {
    const pages = await Page.find();
    res.status(200).json({ success: true, data: pages });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Get Single Page
exports.getPageById = async (req, res) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ success: false, message: "Page not found" });
    res.status(200).json({ success: true, data: page });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Update Page
exports.updatePage = async (req, res) => {
  try {
    const page = await Page.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!page) return res.status(404).json({ success: false, message: "Page not found" });
    res.status(200).json({ success: true, data: page });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Delete Page
exports.deletePage = async (req, res) => {
  try {
    const page = await Page.findByIdAndDelete(req.params.id);
    if (!page) return res.status(404).json({ success: false, message: "Page not found" });
    res.status(200).json({ success: true, message: "Page deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Change Status of Page
exports.setActivePage = async (req, res) => {
  try {
    const { pageId } = req.params;

    // Reset all pages
    await Page.updateMany({}, { isActive: false });

    // Set selected page active
    const page = await Page.findByIdAndUpdate(
      pageId,
      { isActive: true, status: "published" },
      { new: true }
    );

    if (!page) return res.status(404).json({ message: "Page not found" });

    res.json({ message: "Page set as active", page });
  } catch (err) {
    res.status(500).json({ error: "Failed to update active page" });
  }
};

// Active page
exports.getActivePage = async (req, res) => {
  try {
    const page = await Page.findOne({ isActive: true });
    if (!page) return res.status(404).json({ message: "No active page" });
    res.json(page);
  } catch (err) {
    console.log("err", err)
    res.status(500).json({ error: "Failed to get active page" });
  }
};

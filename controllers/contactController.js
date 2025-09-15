const ContactSubmission = require("../models/ContactSubmission");

const submitContact = async (req, res) => {
  const { pageId, fields } = req.body;
  const submission = await ContactSubmission.create({ pageId, fields });
  res.json(submission);
};

const getSubmissions = async (req, res) => {
  const submissions = await ContactSubmission.find().populate("pageId");
  res.json(submissions);
};

module.exports = { submitContact, getSubmissions };

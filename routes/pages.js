const express = require("express");
const {
  createPage,
  getPages,
  getPageById,
  updatePage,
  deletePage,
  getActivePage,
  setActivePage
} = require("../controllers/pageController");
const { protect } = require("../middleware/auth");
const { adminOnly } = require("../middleware/roles");

const router = express.Router();

router.get("/active", protect, getActivePage);
router.route("/")
  .get(getPages)
  .post(protect, createPage);

router.route("/:id")
  .get(getPageById)
  .put(protect, updatePage)
  .delete(protect, adminOnly, deletePage);
router.put("/:pageId/activate", protect, setActivePage);

module.exports = router;

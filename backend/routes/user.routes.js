const express = require("express");
const router = express.Router();
const {
  getAllUsers,
  updateProfile,
  blockUser,
  addStory,
  getStories,
  searchUsers,
} = require("../controllers/user.controller");
const { protect } = require("../middleware/protect.middleware");

router.use(protect);

router.get("/", getAllUsers);
router.get("/search", searchUsers);
router.put("/profile", updateProfile);
router.put("/block/:userId", blockUser);
router.post("/story", addStory);
router.get("/stories", getStories);

module.exports = router;
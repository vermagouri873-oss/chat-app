const express = require("express");
const router = express.Router();
const {
  createGroup,
  getMyGroups,
  getGroupMessages,
  addMember,
  removeMember,
} = require("../controllers/group.controller");
const { protect } = require("../middleware/protect.middleware");

router.use(protect);

router.post("/", createGroup);
router.get("/", getMyGroups);
router.get("/:groupId/messages", getGroupMessages);
router.put("/:groupId/add", addMember);
router.delete("/:groupId/remove/:userId", removeMember);

module.exports = router;
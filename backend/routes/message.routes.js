const express = require("express");
const router = express.Router();
const {
  sendMessage,
  getMessages,
  markSeen,
  reactToMessage,
  deleteMessage,
} = require("../controllers/message.controller");
const { protect } = require("../middleware/protect.middleware");

router.use(protect);

router.post("/", sendMessage);
router.get("/:userId", getMessages);
router.put("/:messageId/seen", markSeen);
router.put("/:messageId/react", reactToMessage);
router.delete("/:messageId", deleteMessage);

module.exports = router;
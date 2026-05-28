const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  sendMessage,
  allMessage,
  deleteMessage,
} = require("../controllers/chatsControllers/msgController");

router.post("/", protect, sendMessage);
router.get("/:chatId", protect, allMessage);
router.delete("/:messageId", protect, deleteMessage);

module.exports = router;

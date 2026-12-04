
const express = require("express");
const router = express.Router();

const {
    sendMessage,
    getAllMessages,
    markMessageAsRead
} = require("../controllers/messageController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Customer sends a message
router.post("/", sendMessage);

// Admin views all messages
router.get("/", authMiddleware, adminMiddleware, getAllMessages);

// Admin marks a message as read
router.put("/:id/read", authMiddleware, adminMiddleware, markMessageAsRead);

module.exports = router;

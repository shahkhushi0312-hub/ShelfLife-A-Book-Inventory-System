
const Message = require("../models/Message");

// CUSTOMER SENDS MESSAGE
const sendMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const newMessage = await Message.create({
            name,
            email,
            subject,
            message
        });

        res.status(201).json({
            message: "Your message has been sent successfully!",
            data: newMessage
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to send message",
            error: error.message
        });
    }
};

// ADMIN GETS ALL MESSAGES
const getAllMessages = async (req, res) => {
    try {
        const messages = await Message.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Messages fetched successfully",
            messages
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch messages",
            error: error.message
        });
    }
};

// ADMIN MARKS MESSAGE AS READ
const markMessageAsRead = async (req, res) => {
    try {
        const updatedMessage = await Message.findByIdAndUpdate(
            req.params.id,
            { status: "Read" },
            { new: true }
        );

        if (!updatedMessage) {
            return res.status(404).json({
                message: "Message not found"
            });
        }

        res.status(200).json({
            message: "Message marked as read",
            data: updatedMessage
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update message",
            error: error.message
        });
    }
};

module.exports = {
    sendMessage,
    getAllMessages,
    markMessageAsRead
};

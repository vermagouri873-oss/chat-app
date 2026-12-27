const Message = require("../models/message.model");

// Send message
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, groupId, text, media, mediaType, replyTo } = req.body;

    const message = await Message.create({
      senderId: req.user._id,
      receiverId,
      groupId,
      text,
      media,
      mediaType,
      replyTo,
    });

    res.status(201).json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get messages between two users
exports.getMessages = async (req, res) => {
  try {
    const { userId } = req.params;

    const messages = await Message.find({
      $or: [
        { senderId: req.user._id, receiverId: userId },
        { senderId: userId, receiverId: req.user._id },
      ],
      deletedFor: { $ne: req.user._id },
      deletedForEveryone: false,
    })
      .populate("replyTo")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mark message as seen
exports.markSeen = async (req, res) => {
  try {
    const { messageId } = req.params;
    const message = await Message.findByIdAndUpdate(
      messageId,
      { seen: true, seenAt: new Date() },
      { new: true }
    );
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// React to message
exports.reactToMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const { emoji } = req.body;

    const message = await Message.findById(messageId);
    const existingReaction = message.reactions.find(
      (r) => r.userId.toString() === req.user._id.toString()
    );

    if (existingReaction) {
      existingReaction.emoji = emoji;
    } else {
      message.reactions.push({ userId: req.user._id, emoji });
    }

    await message.save();
    res.json(message);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete message
exports.deleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const { deleteForEveryone } = req.body;

    if (deleteForEveryone) {
      await Message.findByIdAndUpdate(messageId, {
        deletedForEveryone: true,
        text: "",
        media: "",
      });
    } else {
      await Message.findByIdAndUpdate(messageId, {
        $push: { deletedFor: req.user._id },
      });
    }

    res.json({ message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
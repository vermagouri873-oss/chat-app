const Group = require("../models/group.model");
const Message = require("../models/message.model");

// Create group
exports.createGroup = async (req, res) => {
  try {
    const { name, description, members } = req.body;

    const group = await Group.create({
      name,
      description,
      admin: req.user._id,
      members: [...members, req.user._id],
    });

    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get my groups
exports.getMyGroups = async (req, res) => {
  try {
    const groups = await Group.find({ members: req.user._id })
      .populate("members", "username profilePic isOnline")
      .populate("admin", "username profilePic");

    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get group messages
exports.getGroupMessages = async (req, res) => {
  try {
    const { groupId } = req.params;

    const messages = await Message.find({
      groupId,
      deletedForEveryone: false,
    })
      .populate("senderId", "username profilePic")
      .populate("replyTo")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add member
exports.addMember = async (req, res) => {
  try {
    const { groupId } = req.params;
    const { userId } = req.body;

    const group = await Group.findByIdAndUpdate(
      groupId,
      { $addToSet: { members: userId } },
      { new: true }
    );

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove member
exports.removeMember = async (req, res) => {
  try {
    const { groupId, userId } = req.params;

    const group = await Group.findByIdAndUpdate(
      groupId,
      { $pull: { members: userId } },
      { new: true }
    );

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
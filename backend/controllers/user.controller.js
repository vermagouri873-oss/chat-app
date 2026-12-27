const User = require("../models/user.model");

// Get all users (for search)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id } }).select(
      "-password"
    );
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search users by username
exports.searchUsers = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || query.trim() === "") {
      return res.json([]);
    }

    const users = await User.find({
      username: { $regex: query, $options: "i" },
      _id: { $ne: req.user._id },
    }).select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const { username, bio, profilePic } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { username, bio, profilePic },
      { new: true }
    ).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Block user
exports.blockUser = async (req, res) => {
  try {
    const { userId } = req.params;

    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { blockedUsers: userId },
    });

    res.json({ message: "User blocked" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add story
exports.addStory = async (req, res) => {
  try {
    const { media } = req.body;

    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $push: {
          stories: { media, expiresAt },
        },
      },
      { new: true }
    );

    res.json(user.stories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all stories
exports.getStories = async (req, res) => {
  try {
    const now = new Date();
    const users = await User.find({
      "stories.expiresAt": { $gt: now },
    }).select("username profilePic stories");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
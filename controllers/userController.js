const User = require("../models/User");

// Get all users
const getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// Get user by ID
const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

// Delete User
const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ message: "User deleted successfully" });
};

module.exports = { getUsers, getUserById, deleteUser };

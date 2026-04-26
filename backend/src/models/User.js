const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  email: { type: String, unique: true, lowercase: true, required: true },
  password: { type: String, required: true },
  status: { type: String, enum: ["online", "offline", "away"], default: "offline" },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
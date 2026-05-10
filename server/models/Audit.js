const mongoose = require("mongoose");

const auditSchema = new mongoose.Schema({
  chatgpt: Number,
  claude: Number,
  cursor: Number,
  gemini: Number,
  total: Number,
  savings: Number,
  recommendation: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Audit", auditSchema);
const mongoose = require("mongoose");

const codeHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },

    question: {
      type: String,
      required: true,
      trim: true
    },

    code: {
      type: String,
      required: true
    },

    language: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "CodeHistory",
  codeHistorySchema
);
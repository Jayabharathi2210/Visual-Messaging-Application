const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["private", "group"],
      required: true
    },

    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      }
    ],

    group: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      default: null
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Conversation", conversationSchema);
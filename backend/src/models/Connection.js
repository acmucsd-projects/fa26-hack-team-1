const mongoose = require('mongoose');

const connectionSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      validate: {
        validator: function (value) {
          return String(value) !== String(this.sender);
        },
        message: 'A user cannot send a connection request to themselves.',
      },
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'declined'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);
connectionSchema.index({ sender: 1, recipient: 1 }, { unique: true });
module.exports = mongoose.model('Connection', connectionSchema);
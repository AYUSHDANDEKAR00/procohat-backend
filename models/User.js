const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email:    { type: String, required: true },
  passwordHash: String,
  role: { type: String, enum: ['admin', 'approver', 'user'], default: 'approver' },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  rejectionReason: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

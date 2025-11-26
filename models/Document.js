const mongoose = require('mongoose');
const { Schema } = mongoose;

const approverStatusSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['Pending', 'Approved'], default: 'Pending' },
  updatedAt: Date
});

const documentSchema = new Schema({
  name: { type: String, required: true },
  approvers: [approverStatusSchema],
  currentIndex: { type: Number, default: 0 },
  overallStatus: {
    type: String,
    enum: ['Pending', 'InProgress', 'Approved'],
    default: 'Pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Document', documentSchema);

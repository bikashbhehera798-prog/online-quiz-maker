const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  score: { type: Number, required: true },
  total: { type: Number, required: true },
  answers: [{ questionId: String, selectedIndex: Number }],
  takenAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Result', ResultSchema);

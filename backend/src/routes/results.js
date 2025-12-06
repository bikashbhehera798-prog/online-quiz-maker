const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const Result = require('../models/Result');
const auth = require('../middleware/auth');

// submit result (no cheating: server checks correct indexes)
router.post('/submit', auth, async (req, res) => {
  try {
    const { quizId, answers } = req.body; // answers: [{ questionId, selectedIndex }]
    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    let score = 0;
    for (const a of answers) {
      const q = quiz.questions.id(a.questionId);
      if (!q) continue;
      if (q.correctIndex === a.selectedIndex) score++;
    }
    const total = quiz.questions.length;
    const result = await Result.create({ quiz: quizId, user: req.user.id, score, total, answers });
    res.json({ resultId: result._id, score, total });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// get results for a user
router.get('/me', auth, async (req, res) => {
  const results = await Result.find({ user: req.user.id }).populate('quiz', 'title');
  res.json(results);
});

module.exports = router;

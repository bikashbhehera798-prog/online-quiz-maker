const express = require('express');
const router = express.Router();
const Quiz = require('../models/Quiz');
const auth = require('../middleware/auth');

// create quiz (auth)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, questions } = req.body;
    const quiz = await Quiz.create({ title, description, questions, creator: req.user.id });
    res.status(201).json(quiz);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// list quizzes
router.get('/', async (req, res) => {
  const quizzes = await Quiz.find().select('title description createdAt').limit(100);
  res.json(quizzes);
});

// get quiz by id (for taking) — return without revealing correctIndex to clients or include if you want—we will hide correctIndex.
router.get('/:id', async (req, res) => {
  const quiz = await Quiz.findById(req.params.id).lean();
  if (!quiz) return res.status(404).json({ message: 'Not found' });
  // remove correctIndex before sending to taker:
  const safeQuestions = quiz.questions.map(q => ({
    _id: q._id,
    text: q.text,
    options: q.options.map(o => o.text)
  }));
  res.json({ _id: quiz._id, title: quiz.title, description: quiz.description, questions: safeQuestions });
});

module.exports = router;

import React, { useState } from 'react';

function QuizForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([{ question: '', options: ['', '', '', ''], answer: 0 }]);

  const handleQuestionChange = (index, value) => {
    const newQuestions = [...questions];
    newQuestions[index].question = value;
    setQuestions(newQuestions);
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].options[oIndex] = value;
    setQuestions(newQuestions);
  };

  const handleAnswerChange = (qIndex, value) => {
    const newQuestions = [...questions];
    newQuestions[qIndex].answer = Number(value);
    setQuestions(newQuestions);
  };

  const addQuestion = () => {
    setQuestions([...questions, { question: '', options: ['', '', '', ''], answer: 0 }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, questions });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Quiz Title:</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      </div>
      {questions.map((q, qi) => (
        <div key={qi} style={{ marginTop: '20px', border: '1px solid #ccc', padding: '10px' }}>
          <label>Question {qi + 1}:</label>
          <input value={q.question} onChange={(e) => handleQuestionChange(qi, e.target.value)} required />
          {q.options.map((o, oi) => (
            <div key={oi}>
              <label>Option {oi + 1}:</label>
              <input value={o} onChange={(e) => handleOptionChange(qi, oi, e.target.value)} required />
            </div>
          ))}
          <div>
            <label>Answer (0-3):</label>
            <input type="number" min="0" max="3" value={q.answer} onChange={(e) => handleAnswerChange(qi, e.target.value)} required />
          </div>
        </div>
      ))}
      <button type="button" onClick={addQuestion} style={{ marginTop: '10px' }}>Add Question</button>
      <button type="submit" style={{ marginTop: '10px' }}>Create Quiz</button>
    </form>
  );
}

export default QuizForm;

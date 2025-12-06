import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getQuizById, submitResult } from '../api';

function QuizTake() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    getQuizById(id).then(res => {
      setQuiz(res.data);
      setAnswers(new Array(res.data.questions.length).fill(null));
    }).catch(console.error);
  }, [id]);

  const handleChange = (qIndex, value) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = Number(value);
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    try {
      await submitResult(id, { answers });
      alert('Result submitted!');
    } catch (error) {
      console.error(error);
      alert('Failed to submit.');
    }
  };

  if (!quiz) return <div>Loading...</div>;

  return (
    <div>
      <h2>{quiz.title}</h2>
      {quiz.questions.map((q, qi) => (
        <div key={qi} style={{ marginBottom: '15px' }}>
          <p>{q.question}</p>
          {q.options.map((opt, oi) => (
            <label key={oi} style={{ display: 'block' }}>
              <input
                type="radio"
                name={`q${qi}`}
                value={oi}
                checked={answers[qi] === oi}
                onChange={(e) => handleChange(qi, e.target.value)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default QuizTake;

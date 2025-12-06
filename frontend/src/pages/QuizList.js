import React, { useEffect, useState } from 'react';
import { getQuizzes } from '../api';
import { Link } from 'react-router-dom';

function QuizList() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    getQuizzes().then(res => setQuizzes(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h2>All Quizzes</h2>
      <ul>
        {quizzes.map(q => (
          <li key={q._id}>
            <Link to={`/quiz/${q._id}`}>{q.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default QuizList;

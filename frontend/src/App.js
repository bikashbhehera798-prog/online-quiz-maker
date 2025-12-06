import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import CreateQuiz from './pages/CreateQuiz';
import QuizTake from './pages/QuizTake';
import QuizList from './pages/QuizList';
import LoginRegister from './pages/LoginRegister';

function App() {
  return (
    <div>
      <nav style={{ padding: '10px', background: '#eee' }}>
        <Link to="/" style={{ margin: '0 10px' }}>Home</Link>
        <Link to="/quizzes" style={{ margin: '0 10px' }}>Quizzes</Link>
        <Link to="/create" style={{ margin: '0 10px' }}>Create Quiz</Link>
        <Link to="/login" style={{ margin: '0 10px' }}>Login/Register</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateQuiz />} />
        <Route path="/quizzes" element={<QuizList />} />
        <Route path="/quiz/:id" element={<QuizTake />} />
        <Route path="/login" element={<LoginRegister />} />
      </Routes>
    </div>
  );
}

export default App;

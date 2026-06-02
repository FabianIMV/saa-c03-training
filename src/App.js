import React, { useState, useCallback } from 'react';
import { questions, shuffleArray, DOMAINS } from './questions';
import Quiz from './components/Quiz';
import Results from './components/Results';
import Home from './components/Home';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('home'); // home | quiz | results
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [answers, setAnswers] = useState({}); // { questionId: selectedIndex }
  const [reviewMode, setReviewMode] = useState(false);

  const startQuiz = useCallback((mode) => {
    let pool;
    if (mode === 'review' && Object.keys(answers).length > 0) {
      pool = quizQuestions.filter(
        (q) => answers[q.id] !== undefined && answers[q.id] !== q.correct
      );
      if (pool.length === 0) pool = quizQuestions;
    } else {
      pool = shuffleArray(questions);
    }
    setQuizQuestions(pool);
    setAnswers({});
    setReviewMode(mode === 'review');
    setScreen('quiz');
  }, [answers, quizQuestions]);

  const handleAnswer = useCallback((questionId, selected) => {
    setAnswers((prev) => ({ ...prev, [questionId]: selected }));
  }, []);

  const handleFinish = useCallback(() => {
    setScreen('results');
  }, []);

  const handleReviewWrong = useCallback(() => {
    const wrong = quizQuestions.filter(
      (q) => answers[q.id] !== undefined && answers[q.id] !== q.correct
    );
    if (wrong.length === 0) return;
    setQuizQuestions(wrong);
    setAnswers({});
    setScreen('quiz');
  }, [quizQuestions, answers]);

  const handleHome = useCallback(() => {
    setScreen('home');
    setAnswers({});
    setQuizQuestions([]);
  }, []);

  if (screen === 'home') return <Home onStart={startQuiz} totalQuestions={questions.length} />;
  if (screen === 'results') return (
    <Results
      questions={quizQuestions}
      answers={answers}
      onReviewWrong={handleReviewWrong}
      onHome={handleHome}
      onRestartFull={() => startQuiz('full')}
    />
  );
  return (
    <Quiz
      questions={quizQuestions}
      answers={answers}
      onAnswer={handleAnswer}
      onFinish={handleFinish}
      onHome={handleHome}
    />
  );
}

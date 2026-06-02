import React, { useState, useEffect } from 'react';
import { DOMAINS } from '../questions';
import './Quiz.css';

export default function Quiz({ questions, answers, onAnswer, onFinish, onHome }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const q = questions[currentIdx];
  const isAnswered = revealed;
  const isCorrect = selected === q.correct;

  const correctCount = Object.entries(answers).filter(
    ([id, sel]) => questions.find((x) => x.id === parseInt(id))?.correct === sel
  ).length;

  useEffect(() => {
    setSelected(null);
    setRevealed(false);
  }, [currentIdx]);

  const handleSelect = (idx) => {
    if (revealed) return;
    setSelected(idx);
  };

  const handleConfirm = () => {
    if (selected === null) return;
    setRevealed(true);
    onAnswer(q.id, selected);
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      onFinish();
    }
  };

  const progress = ((currentIdx + (revealed ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="app-container">
      {/* Header */}
      <div className="quiz-header">
        <button className="btn btn-secondary btn-sm" onClick={onHome}>← Home</button>
        <div className="quiz-score">
          <span className="score-correct">{correctCount}</span>
          <span className="score-sep">/</span>
          <span className="score-total">{Object.keys(answers).length}</span>
          <span className="score-label">correct</span>
        </div>
        <div className="quiz-counter">{currentIdx + 1} / {questions.length}</div>
      </div>

      {/* Progress bar */}
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {/* Question card */}
      <div className="card quiz-card">
        <div className="quiz-meta">
          <span className={`domain-badge d${q.domain}`}>
            Domain {q.domain}: {DOMAINS[q.domain].name}
          </span>
        </div>

        <p className="quiz-question">{q.question}</p>

        <div className="options-list">
          {q.options.map((opt, i) => {
            let cls = 'option';
            if (revealed) {
              if (i === q.correct) cls += ' option-correct';
              else if (i === selected && i !== q.correct) cls += ' option-incorrect';
              else cls += ' option-dimmed';
            } else if (i === selected) {
              cls += ' option-selected';
            }
            return (
              <button key={i} className={cls} onClick={() => handleSelect(i)}>
                <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                <span className="option-text">{opt}</span>
                {revealed && i === q.correct && <span className="option-icon">✓</span>}
                {revealed && i === selected && i !== q.correct && <span className="option-icon">✗</span>}
              </button>
            );
          })}
        </div>

        {!revealed && (
          <div className="quiz-actions">
            <button
              className="btn btn-primary"
              onClick={handleConfirm}
              disabled={selected === null}
            >
              Confirm Answer
            </button>
          </div>
        )}

        {revealed && (
          <div className={`explanation-box ${isCorrect ? 'expl-correct' : 'expl-incorrect'}`}>
            <div className="expl-header">
              <span className="expl-verdict">{isCorrect ? '✓ Correct!' : '✗ Incorrect'}</span>
              {!isCorrect && (
                <span className="expl-correct-label">
                  Correct answer: <strong>{String.fromCharCode(65 + q.correct)}</strong>
                </span>
              )}
            </div>
            <p className="expl-text">{q.explanation}</p>
            <button className="btn btn-primary" onClick={handleNext}>
              {currentIdx < questions.length - 1 ? 'Next Question →' : 'See Results →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

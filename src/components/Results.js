import React, { useState } from 'react';
import { DOMAINS } from '../questions';
import './Results.css';

export default function Results({ questions, answers, onReviewWrong, onHome, onRestartFull }) {
  const [showReview, setShowReview] = useState(false);
  const [reviewFilter, setReviewFilter] = useState('all'); // all | wrong

  const totalAnswered = Object.keys(answers).length;
  const correct = Object.entries(answers).filter(
    ([id, sel]) => questions.find((q) => q.id === parseInt(id))?.correct === sel
  ).length;
  const pct = totalAnswered > 0 ? Math.round((correct / totalAnswered) * 100) : 0;

  const domainStats = Object.entries(DOMAINS).map(([id, d]) => {
    const dQuestions = questions.filter((q) => q.domain === parseInt(id) && answers[q.id] !== undefined);
    const dCorrect = dQuestions.filter((q) => answers[q.id] === q.correct).length;
    return {
      id: parseInt(id),
      name: d.name,
      total: dQuestions.length,
      correct: dCorrect,
      pct: dQuestions.length > 0 ? Math.round((dCorrect / dQuestions.length) * 100) : null,
    };
  });

  const reviewQuestions = reviewFilter === 'wrong'
    ? questions.filter((q) => answers[q.id] !== undefined && answers[q.id] !== q.correct)
    : questions.filter((q) => answers[q.id] !== undefined);

  const wrongCount = questions.filter(
    (q) => answers[q.id] !== undefined && answers[q.id] !== q.correct
  ).length;

  const scoreLabel = pct >= 72 ? { text: 'PASS', cls: 'verdict-pass' } : { text: 'KEEP STUDYING', cls: 'verdict-fail' };

  return (
    <div className="app-container">
      <div className="results-header">
        <button className="btn btn-secondary btn-sm" onClick={onHome}>← Home</button>
      </div>

      {/* Score card */}
      <div className="card results-score-card">
        <div className="results-circle-wrap">
          <svg className="results-circle" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="var(--surface2)" strokeWidth="10" />
            <circle
              cx="60" cy="60" r="52"
              fill="none"
              stroke={pct >= 72 ? 'var(--correct)' : pct >= 50 ? '#f39c12' : 'var(--incorrect)'}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${(pct / 100) * 326.7} 326.7`}
              transform="rotate(-90 60 60)"
            />
            <text x="60" y="55" textAnchor="middle" fill="var(--text)" fontSize="22" fontWeight="800">{pct}%</text>
            <text x="60" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="11">{correct}/{totalAnswered}</text>
          </svg>
        </div>
        <div className="results-info">
          <h2 className="results-title">Quiz Complete!</h2>
          <span className={`verdict-badge ${scoreLabel.cls}`}>{scoreLabel.text}</span>
          <p className="results-subtitle">
            Passing score for SAA-C03 is approximately 72%
          </p>
          <div className="results-actions">
            <button className="btn btn-primary" onClick={onRestartFull}>Restart Full Quiz</button>
            {wrongCount > 0 && (
              <button className="btn btn-danger" onClick={onReviewWrong}>
                Retry Wrong ({wrongCount})
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Domain breakdown */}
      <div className="card results-domains">
        <h3 className="section-title">Score by Domain</h3>
        <div className="domain-stats">
          {domainStats.map((d) => (
            <div key={d.id} className="domain-stat-row">
              <span className={`domain-badge d${d.id}`}>D{d.id}</span>
              <span className="dstat-name">{d.name}</span>
              {d.total > 0 ? (
                <>
                  <div className="dstat-bar-wrap">
                    <div
                      className="dstat-bar-fill"
                      style={{
                        width: `${d.pct}%`,
                        background: d.pct >= 72 ? 'var(--correct)' : d.pct >= 50 ? '#f39c12' : 'var(--incorrect)',
                      }}
                    />
                  </div>
                  <span className="dstat-pct">{d.pct}%</span>
                  <span className="dstat-count">{d.correct}/{d.total}</span>
                </>
              ) : (
                <span className="dstat-na">—</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Review section */}
      <div className="card">
        <div className="review-header">
          <h3 className="section-title">Review Answers</h3>
          <div className="review-filter">
            <button
              className={`btn btn-sm ${reviewFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setReviewFilter('all')}
            >All</button>
            <button
              className={`btn btn-sm ${reviewFilter === 'wrong' ? 'btn-danger' : 'btn-secondary'}`}
              onClick={() => setReviewFilter('wrong')}
            >Wrong ({wrongCount})</button>
          </div>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setShowReview((s) => !s)}
          >
            {showReview ? 'Hide' : 'Show'} Review
          </button>
        </div>

        {showReview && (
          <div className="review-list">
            {reviewQuestions.length === 0 && (
              <p className="review-empty">No questions to show.</p>
            )}
            {reviewQuestions.map((q, i) => {
              const userAnswer = answers[q.id];
              const wasCorrect = userAnswer === q.correct;
              return (
                <div key={q.id} className={`review-item ${wasCorrect ? 'review-correct' : 'review-wrong'}`}>
                  <div className="review-item-header">
                    <span className={`review-num ${wasCorrect ? 'rnum-correct' : 'rnum-wrong'}`}>
                      {wasCorrect ? '✓' : '✗'} Q{i + 1}
                    </span>
                    <span className={`domain-badge d${q.domain}`}>D{q.domain}</span>
                  </div>
                  <p className="review-question">{q.question}</p>
                  <div className="review-answers">
                    {q.options.map((opt, idx) => {
                      let cls = 'review-opt';
                      if (idx === q.correct) cls += ' review-opt-correct';
                      if (idx === userAnswer && idx !== q.correct) cls += ' review-opt-wrong';
                      return (
                        <div key={idx} className={cls}>
                          <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                          {idx === q.correct && <span className="review-tag review-tag-correct">Correct</span>}
                          {idx === userAnswer && idx !== q.correct && <span className="review-tag review-tag-wrong">Your answer</span>}
                        </div>
                      );
                    })}
                  </div>
                  <div className="review-expl">
                    <strong>Explanation:</strong> {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import { DOMAINS } from '../questions';
import './Home.css';

export default function Home({ onStart, totalQuestions }) {
  return (
    <div className="app-container">
      <div className="home-hero">
        <div className="home-badge">AWS Certified</div>
        <h1 className="home-title">
          Solutions Architect<br />
          <span className="home-title-accent">Associate</span>
        </h1>
        <p className="home-subtitle">SAA-C03 Practice Quiz · {totalQuestions} Questions</p>

        <div className="home-actions">
          <button className="btn btn-primary home-btn-main" onClick={() => onStart('full')}>
            Start Full Quiz (Shuffled)
          </button>
        </div>

        <div className="domain-grid">
          {Object.entries(DOMAINS).map(([id, d]) => (
            <div key={id} className="domain-card">
              <span className={`domain-badge d${id}`}>Domain {id}</span>
              <p className="domain-name">{d.name}</p>
              <p className="domain-weight">{Math.round(d.weight * 100)}% of exam</p>
            </div>
          ))}
        </div>

        <div className="home-features">
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span>Immediate feedback with detailed explanations</span>
          </div>
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span>Real-time score tracking by domain</span>
          </div>
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span>Review incorrect answers at the end</span>
          </div>
          <div className="feature">
            <span className="feature-icon">✓</span>
            <span>Scenario-based exam-style questions</span>
          </div>
        </div>
      </div>
    </div>
  );
}

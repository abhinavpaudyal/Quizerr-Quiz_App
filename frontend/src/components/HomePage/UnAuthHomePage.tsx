import React from "react";
import { Link } from "react-router-dom";

function UnAuthHomePage() {
  return (
    <div className="unauth-home">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Quizerr</h1>
          <p className="hero-subtitle">
            Dive into exciting quizzes that challenge your knowledge and sharpen
            your skills. Start your journey and rise through the ranks today!
          </p>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Why Choose MindQuest?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Personalized Challenges</h3>
            <p>
              Build your own quizzes with unique formats to match your interests
              and learning pace.
            </p>
          </div>
          <div className="feature-card">
            <h3>Smart Progress Tracking</h3>
            <p>
              Track your growth with real-time insights and performance
              statistics to stay ahead.
            </p>
          </div>
          <div className="feature-card">
            <h3>Immersive User Experience</h3>
            <p>
              Enjoy a sleek, intuitive design that makes learning fun and keeps
              you coming back for more.
            </p>
          </div>
        </div>

        <div className="hero-buttons">
          <Link to="/register" className="action-button">
            Get Started
          </Link>
          <Link to="/login" className="grey-button">
            Log In
          </Link>
        </div>
      </section>
    </div>
  );
}

export default UnAuthHomePage;

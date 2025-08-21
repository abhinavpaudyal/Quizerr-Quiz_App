import React from "react";
import { Link } from "react-router-dom";

function UnAuthHomePage() {
  return (
    <div className="unauth-home">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Quizerr</h1>
          <p className="hero-subtitle">
            Explore fun and challenging quizzes. Join today to test your skills
            and climb the leaderboard!
          </p>
          
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">What Makes Us Different?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Customizable Quizzes</h3>
            <p>
              Create your own quizzes with a variety of question types to make
              learning fun and interactive.
            </p>
          </div>
          <div className="feature-card">
            <h3>Performance Insights</h3>
            <p>
              Get detailed analytics on your quiz attempts to improve your
              knowledge over time.
            </p>
          </div>
          <div className="feature-card">
            <h3>Engaging Design</h3>
            <p>
              Enjoy a smooth and visually appealing experience designed to keep
              you motivated.
            </p>
          </div>
        </div>

        <div className="hero-buttons">
            <Link to="/register" className="action-button">
              Join Now
            </Link>
            <Link to="/login" className="grey-button">
              Sign In
            </Link>
          </div>
      </section>
    </div>
  );
}

export default UnAuthHomePage;

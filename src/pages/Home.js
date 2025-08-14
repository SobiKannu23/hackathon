import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <span>CareerPath</span>
        </div>
        <nav className="nav-links">
          <a href="#how">How it Works</a>
          <a href="#success">Success Stories</a>
          <a href="#invite">Invite</a>
          <button className="btn-primary" onClick={() => navigate("/signin")}>
            Get Started
          </button>
          <button className="btn-outline">Upgrade</button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="hero">
        <h1>CareerPath</h1>
        <p>
          Discover your potential, build your skills, and connect with industry
          mentors to accelerate your career journey.
        </p>
        <div className="hero-buttons">
          <button className="btn-blue" onClick={() => navigate("/signin")}>
            Start Your Journey
          </button>
          <button
            className="btn-outline"
            onClick={() => navigate("/assessment")} // Updated navigation
          >
            Take Assessment
          </button>
        </div>
      </main>

      {/* Features Section */}
      <section className="features">
        <FeatureCard
          icon="🎯"
          title="Career Assessment"
          onClick={() => navigate("/assessment")}
        />
        <FeatureCard
          icon="📚"
          title="Launchpad"
          onClick={() => navigate("/launchpad")} // LaunchPad page
        />
        <FeatureCard
          icon="👥"
          title="Peer Community"
          onClick={() => navigate("/community")}
        />
        <FeatureCard
          icon="🏆"
          title="Achievements"
          onClick={() => navigate("/achievements")}
        />
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, onClick }) {
  return (
    <div
      className="feature-card"
      style={{ cursor: "pointer" }}
      onClick={onClick}
    >
      <div className="icon">{icon}</div>
      <p>{title}</p>
    </div>
  );
}

export default Home;

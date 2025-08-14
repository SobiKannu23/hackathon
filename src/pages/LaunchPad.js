import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function LaunchPad() {
  const navigate = useNavigate();

  return (
    <div className="launchpad-container">
      <h1 className="launchpad-title">🚀 Welcome to Launch Pad</h1>
      <p className="launchpad-description">
        Kickstart your learning journey with curated resources, skill-building activities, and challenges.
      </p>

      <div className="launchpad-section">
        {/* Card 1 */}
        <div
          className="launchpad-card"
          onClick={() => navigate("/basics")}
        >
          <h3>📚 Learn Basics</h3>
          <p>Start from scratch with beginner-friendly guides and tutorials.</p>
        </div>

        {/* Card 2 */}
        <div
          className="launchpad-card"
          onClick={() => navigate("/practice")}
        >
          <h3>💡 Practice Skills</h3>
          <p>Hands-on exercises to sharpen and improve your abilities.</p>
        </div>

        {/* Card 3 */}
        <div
          className="launchpad-card"
          onClick={() => navigate("/challenges")}
        >
          <h3>🏆 Take Challenges</h3>
          <p>Test your skills with exciting and fun challenges.</p>
        </div>

        {/* Card 4 */}
        <div
          className="launchpad-card"
          onClick={() => navigate("/resources")}
        >
          
          <h3>🔗 Explore Resources</h3>
          <p>Find curated learning platforms and useful tools.</p>
        </div>
      </div>
    </div>
  );
}

export default LaunchPad;

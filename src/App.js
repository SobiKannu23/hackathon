import React, { useState } from "react";
import LaunchPad from "./pages/LaunchPad";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";
import { auth, db } from "./firebase";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

// =================== HOME ===================
function Home() {
  const navigate = useNavigate();
  const [showPlatforms, setShowPlatforms] = useState(false);

  const platforms = [
    {
      name: "Coursera",
      url: "https://www.coursera.org/",
      blurb: "University-backed courses & professional certificates for software, data, and AI."
    },
    {
      name: "LinkedIn Learning",
      url: "https://www.linkedin.com/learning/",
      blurb: "Bite-size coding courses with career paths and quizzes."
    },
    {
      name: "Udemy",
      url: "https://www.udemy.com/",
      blurb: "Huge catalog for React, Node, Python, DevOps, and more."
    },
    {
      name: "edX",
      url: "https://www.edx.org/",
      blurb: "Harvard/MIT platform with deep CS & data programs."
    },
    {
      name: "freeCodeCamp",
      url: "https://www.freecodecamp.org/",
      blurb: "Completely free coding curriculum with verified projects."
    },
    {
      name: "Khan Academy",
      url: "https://www.khanacademy.org/",
      blurb: "Clear fundamentals: algorithms, JS, and math for CS."
    }
  ];

  const handleStartJourney = () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        const selectedDomain = prompt("Enter your domain: tech / design / business");
        if (selectedDomain) {
          localStorage.setItem("selectedDomain", selectedDomain.toLowerCase());
        }
        navigate("/assessment");
      } else {
        alert("Please login first!");
        navigate("/login");
      }
    });
  };

  const handleTakeAssessment = () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/take-assessment");
      } else {
        alert("Please login first to take the assessment!");
        navigate("/login");
      }
    });
  };

  return (
    <div className="container">
      <h1>CareerPath</h1>

      <div className="navbar">
        <a href="#">How it Works</a>
        <a href="#">Success Stories</a>
        <a href="#">Invite</a>
      </div>

      <div className="header-buttons">
        <button onClick={() => navigate("/signup")}>Get Started</button>
        <button onClick={() => navigate("/login")}>Login</button>
      </div>

      <h2>CareerPath</h2>
      <p>
        Discover your potential, build your skills, and connect with industry mentors
        to accelerate your career journey.
      </p>

      <div className="header-buttons">
        <button onClick={handleStartJourney}>Start Your Journey</button>
        <button onClick={handleTakeAssessment}>Take Assessment</button>
      </div>

      <div className="section">
        <div className="section-item" onClick={() => navigate("/launchpad")} style={{ cursor: "pointer" }}>
          🚀 Launch Pad
        </div>

        <div
          className="section-item"
          style={{ cursor: "pointer" }}
          onClick={() => setShowPlatforms((s) => !s)}
          title="Click to view coding course platforms"
        >
          📚 Course Platforms
        </div>

        <div className="section-item">👥 Peer Community</div>
        <div className="section-item">🏆 Achievements</div>
      </div>

      {showPlatforms && (
        <div
          style={{
            marginTop: "1rem",
            padding: "1rem",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.12)",
            backdropFilter: "blur(6px)",
            textAlign: "left",
            maxWidth: 800,
            marginLeft: "auto",
            marginRight: "auto"
          }}
        >
          <h3 style={{ marginTop: 0, marginBottom: "0.75rem" }}>Recommended Coding Platforms</h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {platforms.map((p) => (
              <li
                key={p.name}
                style={{
                  padding: "0.8rem 1rem",
                  borderRadius: "10px",
                  background: "rgba(255,255,255,0.08)",
                  marginBottom: "0.6rem"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div style={{ opacity: 0.9, fontSize: "0.95rem", marginTop: 4 }}>{p.blurb}</div>
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      whiteSpace: "nowrap",
                      background: "#ffd700",
                      color: "black",
                      fontWeight: 700,
                      padding: "8px 12px",
                      borderRadius: "8px",
                      textDecoration: "none"
                    }}
                  >
                    Visit
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <div style={{ textAlign: "right", marginTop: "0.5rem" }}>
            <button
              onClick={() => setShowPlatforms(false)}
              style={{
                background: "transparent",
                color: "white",
                border: "1px solid rgba(255,255,255,0.35)",
                padding: "6px 10px",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// =================== SIGNUP ===================
function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await setDoc(doc(db, "users", userCredential.user.uid), {
        name: form.name,
        email: form.email
      });
      alert(`Account created for: ${form.name}`);
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="form-container">
      <h2>Create an Account</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          autoComplete="off"
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          autoComplete="off"
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          autoComplete="new-password"
        />
        <button type="submit">Sign Up</button>
      </form>
      <p>
        Already have an account?{" "}
        <span className="link" onClick={() => navigate("/login")}>
          Login
        </span>
      </p>
    </div>
  );
}


// =================== LOGIN ===================
function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);
      alert(`Welcome back: ${form.email}`);
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          autoComplete="off"
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          autoComplete="new-password"
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don’t have an account?{" "}
        <span className="link" onClick={() => navigate("/signup")}>
          Sign Up
        </span>
      </p>
    </div>
  );
}


// =================== ASSESSMENT ===================
function Assessment() {
  const [answers, setAnswers] = useState({ q1: "", q2: "" });
  const [recommendation, setRecommendation] = useState("");
  const navigate = useNavigate();

  const generateRecommendation = (field, level) => {
    const recommendations = {
      tech: {
        beginner: "Start with HTML, CSS, and JavaScript basics.",
        intermediate: "Learn a framework like React.js or Flutter.",
        advanced: "Dive into AI/ML or Cloud Computing."
      },
      design: {
        beginner: "Learn Canva and basic color theory.",
        intermediate: "Explore Figma, UI/UX basics.",
        advanced: "Master Adobe Creative Suite."
      },
      business: {
        beginner: "Read basic business books and learn Excel.",
        intermediate: "Understand market research.",
        advanced: "Focus on strategic planning."
      }
    };
    return recommendations[field]?.[level] || "No recommendation available.";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }
    try {
      // Save domain to localStorage for TakeAssessment
      localStorage.setItem("selectedDomain", answers.q1.toLowerCase());

      await setDoc(doc(db, "assessments", user.uid), {
        answers,
        email: user.email,
        createdAt: new Date()
      });

      const rec = generateRecommendation(answers.q1, answers.q2);
      setRecommendation(rec);

      // Navigate to take assessment after showing recommendation
      setTimeout(() => {
        navigate("/take-assessment");
      }, 1500);

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="form-container">
      <h2>Career Assessment</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Which field are you interested in?
          <select
            value={answers.q1}
            onChange={(e) => setAnswers({ ...answers, q1: e.target.value })}
            required
          >
            <option value="">Select</option>
            <option value="tech">Technology</option>
            <option value="design">Design</option>
            <option value="business">Business</option>
          </select>
        </label>

        <label>
          What is your current skill level?
          <select
            value={answers.q2}
            onChange={(e) => setAnswers({ ...answers, q2: e.target.value })}
            required
          >
            <option value="">Select</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>

        <button type="submit">Submit Assessment</button>
      </form>

      {recommendation && (
        <div style={{ marginTop: "1rem", padding: "1rem", background: "rgba(0,0,0,0.3)", borderRadius: "8px" }}>
          <h3>AI Recommendation</h3>
          <p>{recommendation}</p>
        </div>
      )}
    </div>
  );
}

// =================== TAKE ASSESSMENT ===================
function TakeAssessment() {
  const navigate = useNavigate();
  const domain = (localStorage.getItem("selectedDomain") || "general").toLowerCase();

  const questionBank = {
    tech: [
      { q: "What does HTML stand for?", options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyperlinks Text Mark Language"], answer: 1 },
      { q: "Which language is used for React?", options: ["Python", "JavaScript", "Java"], answer: 1 }
    ],
    design: [
      { q: "What is a primary color?", options: ["Red", "Green", "Black"], answer: 0 }
    ],
    business: [
      { q: "What does ROI stand for?", options: ["Return On Investment", "Rate Of Interest", "Revenue On Increase"], answer: 0 }
    ],
    general: [
      { q: "What is the capital of France?", options: ["London", "Paris", "Rome"], answer: 1 }
    ]
  };

  const questions = questionBank[domain] || [];
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [score, setScore] = useState(null);

  const handleSelect = (qIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    let count = 0;
    answers.forEach((ans, i) => {
      if (ans === questions[i].answer) count++;
    });
    setScore(count);
  };

  return (
    <div className="form-container">
      <h2>{domain.toUpperCase()} Assessment</h2>
      {questions.length === 0 && <p>No questions available for {domain}.</p>}
      {questions.map((q, i) => (
        <div key={i} style={{ marginBottom: "1rem" }}>
          <p>{i + 1}. {q.q}</p>
          {q.options.map((opt, idx) => (
            <label key={idx} style={{ display: "block" }}>
              <input
                type="radio"
                name={`q-${i}`}
                checked={answers[i] === idx}
                onChange={() => handleSelect(i, idx)}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}
      {questions.length > 0 && <button onClick={handleSubmit}>Submit</button>}
      {score !== null && (
        <div style={{ marginTop: "1rem" }}>
          <h3>Your Score: {score} / {questions.length}</h3>
          <button onClick={() => navigate("/")}>Go Home</button>
        </div>
      )}
    </div>
  );
}

// =================== APP ROUTES ===================
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/launchpad" element={<LaunchPad />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/take-assessment" element={<TakeAssessment />} />
      </Routes>
    </Router>
  );
}
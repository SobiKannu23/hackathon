import React, { useEffect, useMemo, useRef, useState } from "react";
import * as tf from "@tensorflow/tfjs";
import * as use from "@tensorflow-models/universal-sentence-encoder";
import CourseCard from "../components/CourseCard";
import courses from "../data/courses";

const PRESET_INTERESTS = [
  "web development",
  "javascript",
  "python",
  "data science",
  "machine learning",
  "mobile apps",
  "cloud & devops",
  "sql & databases",
  "ui/ux design",
  "computer science foundations"
];

export default function LearnBasics() {
  const [loading, setLoading] = useState(true);
  const [modelReady, setModelReady] = useState(false);
  const [query, setQuery] = useState("");
  const [activePills, setActivePills] = useState(["web development"]); // default “start from scratch”
  const [results, setResults] = useState([]);

  const modelRef = useRef(null);
  const courseEmbRef = useRef(null); // Tensor2D [N, D]

  const courseCorpus = useMemo(
    () =>
      courses.map(
        (c) =>
          `${c.title}. ${c.description}. Beginner level. Tags: ${c.tags.join(", ")}. Provider: ${c.provider}.`
      ),
    []
  );

  // Load USE model + precompute course embeddings
  useEffect(() => {
    let canceled = false;

    const load = async () => {
      setLoading(true);
      modelRef.current = await use.load(); // downloads once, cached by the browser
      if (canceled) return;

      // Embed all courses once
      const emb = await modelRef.current.embed(courseCorpus); // [N, D]
      // Normalize rows to unit vectors for cosine similarity
      const norm = tf.norm(emb, "euclidean", 1).expandDims(1); // [N,1]
      const normalized = emb.div(norm); // [N, D]
      courseEmbRef.current = normalized; // keep normalized embeddings
      emb.dispose();
      setModelReady(true);
      setLoading(false);
    };

    load();

    return () => {
      canceled = true;
      if (courseEmbRef.current) courseEmbRef.current.dispose();
    };
  }, [courseCorpus]);

  // Build a query text from user pills + input
  const buildQuery = () => {
    const pillText =
      activePills.length > 0 ? `Interests: ${activePills.join(", ")}.`: "";
    const userText =
      query?.trim().length > 0
        ? `My goal: ${query.trim()}.`
        : "I'm a complete beginner. Please recommend the best starting tutorials.";
    return `${userText} ${pillText}`;
  };

  // Run recommendation
  const recommend = async () => {
    if (!modelReady || !courseEmbRef.current) return;
    setLoading(true);

    const qText = buildQuery();
    const qEmb = await modelRef.current.embed([qText]); // [1, D]
    const qNorm = qEmb.div(tf.norm(qEmb, "euclidean", 1).expandDims(1)); // [1, D]

    // cosine = q * courses^T since both are unit vectors
    const scores = qNorm.matMul(courseEmbRef.current.transpose()); // [1, N]
    const data = await scores.data(); // Float32Array length N

    qEmb.dispose();
    qNorm.dispose();
    scores.dispose();

    // Rank by score
    const scored = courses
      .map((c, i) => ({ course: c, score: data[i] }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 8); // top 8

    setResults(scored);
    setLoading(false);
  };

  // Auto-run once when model is ready
  useEffect(() => {
    if (modelReady) recommend();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelReady]);

  const togglePill = (p) => {
    setActivePills((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  return (
    <div className="reco-wrap">
      <div className="reco-header">
        <h2>📚 Learn Basics — Smart Recommendations</h2>
        <p>
          Start from scratch with beginner-friendly guides and tutorials. Select interests
          or type your goal; we’ll recommend the best starting courses using ML.
        </p>
      </div>

      <div className="pill-row">
        {PRESET_INTERESTS.map((p) => (
          <div
            key={p}
            className={`pill ${activePills.includes(p) ? "active" : ""}`}
            onClick={() => togglePill(p)}
          >
            {p}
          </div>
        ))}
      </div>

      <div className="reco-actions">
        <input
          placeholder="Describe your goal (e.g., 'I want to become a frontend developer')"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={recommend} disabled={loading || !modelReady}>
          {loading ? "Finding…" : "Recommend"}
        </button>
        <button
          onClick={() => {
            setQuery("");
            setActivePills(["web development"]);
            recommend();
          }}
          disabled={loading}
        >
          Reset
        </button>
      </div>

      {!modelReady && <p>Loading ML model… (first time may take ~5–10s)</p>}

      <div className="reco-grid">
        {results.map(({ course, score }) => (
          <CourseCard key={course.id} course={course} score={score} />
        ))}
      </div>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { get as levenshtein } from "fast-levenshtein";
export default function App() {
  const [questions, setQuestions] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [answer, setAnswer] = useState("");
  // Load the JSON when component mounts
  useEffect(() => {
    fetch("/questions.json")
      .then((res) => res.json())
      .then((data) => setQuestions(data))
      .catch((err) => console.error("Error loading questions:", err));
  }, []);
  // Function to handle matching
  const handleSubmit = (e) => {
    e.preventDefault();
    if (questions.length === 0) {
      setAnswer("Questions not loaded yet.");
      return;
    }
    let minDistance = Infinity;
    let closest = null;
    questions.forEach((q) => {
      const distance = levenshtein(userInput.toLowerCase(), q.question.toLowerCase());
      if (distance < minDistance) {
        minDistance = distance;
        closest = q;
      }
    });
    if (closest) {
      setAnswer(closest.answer);
    } else {
      setAnswer("No matching question found.");
    }
  };
  return (
    <div style={{ maxWidth: "500px", margin: "2rem auto", padding: "1rem", border: "1px solid #ccc" }}>
      <h2>Ask a Question</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Type your question..."
          style={{ width: "100%", padding: "0.5rem" }}
        />
        <button type="submit" style={{ marginTop: "0.5rem" }}>
          Submit
        </button>
      </form>
      {answer && (
        <div style={{ marginTop: "1rem", padding: "0.5rem", backgroundColor: "#F0F0F0" }}>
          <strong>Answer:</strong> {answer}
        </div>
      )}
    </div>
  );
}

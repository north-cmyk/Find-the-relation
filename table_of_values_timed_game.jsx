import React, { useState, useEffect } from "react";

function generateQuestion(level) {
  let m, b;
  if (level === "beginner") {
    m = 1;
    b = Math.floor(Math.random() * 5) + 1;
  } else if (level === "intermediate") {
    m = Math.floor(Math.random() * 5) + 2;
    b = Math.floor(Math.random() * 5);
  } else {
    m = [0.5, 1.5, -0.5][Math.floor(Math.random() * 3)];
    b = Math.floor(Math.random() * 5) - 2;
  }

  const table = [];
  for (let x = 0; x < 3; x++) {
    table.push({ x, y: m * x + b });
  }

  return { m, b, table };
}

export default function Game() {
  const [level, setLevel] = useState("beginner");
  const [question, setQuestion] = useState(generateQuestion("beginner"));
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [count, setCount] = useState(0);
  const [time, setTime] = useState(30);
  const [timeLimit, setTimeLimit] = useState(30);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (time > 0) {
      const timer = setTimeout(() => setTime(time - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      nextQuestion();
    }
  }, [time]);

  function checkAnswer() {
    const correct = `y=${question.m}x+${question.b}`.replace("+-", "-");
    if (answer.replace(/\s/g, "") === correct) {
      setScore(score + 1);
    }
    nextQuestion();
  }

  function nextQuestion() {
    if (count + 1 >= 10) {
      if (score > 5) {
        setMessage("Level Passed!");
        if (level === "beginner") {
          setLevel("intermediate");
          setTimeLimit(25);
        } else if (level === "intermediate") {
          setLevel("advanced");
          setTimeLimit(20);
        }
      } else {
        setMessage("Retry Level - Time Extended");
        setTimeLimit(timeLimit + 5);
      }
      setScore(0);
      setCount(0);
    } else {
      setCount(count + 1);
    }

    setQuestion(generateQuestion(level));
    setAnswer("");
    setTime(timeLimit);
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Table to Equation Game</h1>
      <p>Level: {level}</p>
      <p>Score: {score}/10</p>
      <p>Time: {time}s</p>

      <table className="border my-4">
        <thead>
          <tr>
            <th className="border px-2">x</th>
            <th className="border px-2">y</th>
          </tr>
        </thead>
        <tbody>
          {question.table.map((row, i) => (
            <tr key={i}>
              <td className="border px-2">{row.x}</td>
              <td className="border px-2">{row.y}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <input
        className="border p-2 w-full"
        placeholder="Enter equation (y=mx+b)"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <button
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
        onClick={checkAnswer}
      >
        Submit
      </button>

      <p className="mt-4">{message}</p>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import "../style.css";

function AboutPage() {
  const quiz = [
    {
      q: "Which country is famous for espresso?",
      a: ["Italy", "Brazil", "Japan", "France"],
      correct: 0
    },
    {
      q: "What does 'latte' mean in Italian?",
      a: ["Milk", "Strong", "Foam", "Sweet"],
      correct: 0
    },
    {
      q: "Which bean variety is known for strong flavor?",
      a: ["Arabica", "Robusta", "Liberica", "Excelsa"],
      correct: 1
    },
    {
      q: "What is the main ingredient in cappuccino?",
      a: ["Milk foam", "Chocolate", "Tea leaves", "Honey"],
      correct: 0
    },
    {
      q: "Which country is credited with discovering coffee?",
      a: ["Ethiopia", "Colombia", "Turkey", "USA"],
      correct: 0
    }
  ];

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const current = quiz[index];

  const nextQuestion = () => {
    if (selected === null) {
      alert("Please select an answer!");
      return;
    }
    if (selected === current.correct) setScore(score + 1);

    const next = index + 1;
    if (next < quiz.length) {
      setIndex(next);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setFinished(false);
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div>
      <header>
      </header>

      <main>
        <section className="about-section">
          <h2 style={{ textAlign: "center" }}>Why I Love Coffee</h2>
          <p>
            Coffee awakens the senses and brings people together. The aroma of freshly brewed beans, the warmth of a cup in hand, and the stories shared over coffee make every sip unforgettable.
          </p>
        </section>

        <section className="about-section">
          <h2 style={{ textAlign: "center" }}>My Coffee Journey</h2>
          <p>
            I started with instant coffee, then discovered espresso and specialty brews. Over time, coffee became my passion and inspired me to build this community blog.
          </p>
          <ol>
            <li>First tasted instant coffee at home</li>
            <li>Discovered espresso and cappuccino</li>
            <li>Explored brewing methods like pour‑over and cold brew</li>
            <li>Joined local cafés and coffee meetups</li>
            <li>Dreamed of building this coffee shop blog</li>
          </ol>
        </section>

        <blockquote style={{ textAlign: "center" }}>
          “Coffee is a language in itself.” – Jackie Chan
        </blockquote>
      </main>

      <div className="box">
        {!finished ? (
          <>
            <h2>{current.q}</h2>
            {current.a.map((option, i) => (
              <div className="choice" key={i}>
                <input
                  type="radio"
                  name="answer"
                  checked={selected === i}
                  onChange={() => setSelected(i)}
                />
                <label>{option}</label>
              </div>
            ))}
            <button onClick={nextQuestion}>Next</button>
          </>
        ) : (
          <div id="score">
            Quiz Finished 🎉
            <br /><br />
            Your Score: {score} / {quiz.length}
            <br /><br />
            <button onClick={restartQuiz}>Restart Quiz</button>
          </div>
        )}
      </div>

      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <footer>
        <p>Contact: coffee@example.com | Phone: (000) 000-0000</p>
        <p>© 2026 Coffee Shop Blog</p>
      </footer>
    </div>
  );
}

export default AboutPage;
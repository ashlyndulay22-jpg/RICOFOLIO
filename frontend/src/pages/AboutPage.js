import React, { useState, useEffect } from "react";
import "../style.css";
import { NavLink } from "react-router-dom";

function AboutPage() {
  const quiz = [
    {
      q: "Who wrote 'Romeo and Juliet'?",
      a: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Mark Twain"],
      correct: 0
    },
    {
      q: "What is the term for a book’s list of chapters?",
      a: ["Index", "Glossary", "Table of Contents", "Foreword"],
      correct: 2
    },
    {
      q: "Which genre is known for magical worlds and creatures?",
      a: ["Fantasy", "Mystery", "Biography", "Non-fiction"],
      correct: 0
    },
    {
      q: "What do you call a book that teaches you how to cook?",
      a: ["Cookbook", "Novel", "Anthology", "Manual"],
      correct: 0
    },
    {
      q: "Which country invented printing with movable type?",
      a: ["China", "Germany", "USA", "Egypt"],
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
        <div className="logo">📚 Reading Blog</div>
        <nav>
          <ul className="nav-menu">
            <li><NavLink to="/home" className={({isActive}) => isActive ? "active" : ""}>Home</NavLink></li>
            <li><NavLink to="/about" className={({isActive}) => isActive ? "active" : ""}>About</NavLink></li>
            <li><NavLink to="/contact" className={({isActive}) => isActive ? "active" : ""}>Contact</NavLink></li>
            <li><NavLink to="/register" className={({isActive}) => isActive ? "active" : ""}>Register</NavLink></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="about-section">
          <h2 style={{ textAlign: "center" }}>Why I Love Reading</h2>
          <p>
            Reading opens doors to new worlds, ideas, and perspectives. The smell of fresh pages, the thrill of a plot twist, and the wisdom hidden in words make every book unforgettable.
          </p>
        </section>

        <section className="about-section">
          <h2 style={{ textAlign: "center" }}>My Reading Journey</h2>
          <p>
            I began with simple storybooks, gradually exploring classics and modern novels. Over time, reading became my passion and a community I wanted to share with others.
          </p>
          <ol>
            <li>Started with fairy tales and comics</li>
            <li>Discovered Shakespeare and world literature</li>
            <li>Explored fantasy and science fiction</li>
            <li>Joined local book clubs</li>
            <li>Dreamed of building this reading blog</li>
          </ol>
        </section>

        <blockquote style={{ textAlign: "center" }}>
          “A reader lives a thousand lives before he dies.” – George R.R. Martin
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
        <p>Contact: email@example.com | Phone: (000) 000-0000</p>
        <p>© 2026 Reading Blog</p>
      </footer>
    </div>
  );
}

export default AboutPage;

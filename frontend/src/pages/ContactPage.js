import React, { useState, useEffect } from "react";
import "../style.css";
import { NavLink } from "react-router-dom";

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [msg, setMsg] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() && email.trim() && message.trim()) {
      setMsg("✅ Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setMsg("❌ Please complete all fields.");
      alert("Error: Please fill in all required fields before submitting.");
    }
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

      <main className="contact-form">
        <h2>Get in Touch</h2>
        <p>Want to share your favorite book, ask a question, or talk about reading journeys? Fill out the form below!</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Your Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <p style={{ color: msg.includes("successfully") ? "green" : "red" }}>
            {msg}
          </p>

          <input type="submit" value="Send Message" id="newcolor" />
        </form>
      </main>

      <section className="resources">
        <h2>Reading Resources</h2>
        <table>
          <thead>
            <tr>
              <th>Resource Name</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Project Gutenberg</td>
              <td>Free access to thousands of classic books online.</td>
            </tr>
            <tr>
              <td>Goodreads</td>
              <td>Community reviews, recommendations, and reading lists.</td>
            </tr>
            <tr>
              <td>Open Library</td>
              <td>Digital library with millions of books to borrow or read.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="map">
        <h2>Find Us</h2>
        <iframe
          src="https://maps.google.com/maps?q=National%20Library%20of%20the%20Philippines&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="300"
          title="map"
        />
      </section>

      <section className="external-links">
        <h2>Explore More</h2>
        <ul>
          <li><a href="https://www.gutenberg.org/" target="_blank" rel="noreferrer">Project Gutenberg</a></li>
          <li><a href="https://www.goodreads.com/" target="_blank" rel="noreferrer">Goodreads</a></li>
          <li><a href="https://openlibrary.org/" target="_blank" rel="noreferrer">Open Library</a></li>
        </ul>
      </section>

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

export default ContactPage;
